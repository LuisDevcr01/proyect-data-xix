const API_URL = "https://proyect-data-xix-api.onrender.com";
const YEAR_MIN = 2000;
const YEAR_MAX = 2025;
const dataset = document.body.dataset.dataset || "pib";
const datasetEndpoints = {
    pib: { countries: "/api/paises", data: "/api/pais/años" },
    homicidios: { countries: "/api/homicidios/paises", data: "/api/homicidios/pais/años" },
    "pib-nominal": { countries: "/api/pib-nominal/paises", data: "/api/pib-nominal/pais/años" },
};
const endpoints = datasetEndpoints[dataset] || datasetEndpoints.pib;
const isNominalGdp = dataset === "pib-nominal";

const elements = {
    country: document.getElementById("pais"),
    suggestions: document.getElementById("sugerenciasPais"),
    yearStart: document.getElementById("añoInicio"),
    yearEnd: document.getElementById("añoFin"),
    submit: document.getElementById("consultar"),
    form: document.getElementById("formularioConsulta"),
    message: document.getElementById("resultado"),
    tableBody: document.getElementById("cuerpoTabla"),
    chartCanvas: document.getElementById("grafico"),
    themeToggle: document.getElementById("themeToggle"),
};

let countries = [];
let chart;
let chartRecords = [];
let chartCountry = "";
let currentRecords = [];
let sortColumn = null;
let sortDirection = "ascending";

function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

function setMessage(message, state = "") {
    elements.message.textContent = message;
    elements.message.dataset.state = state;
}

function clearResults() {
    elements.tableBody.replaceChildren();
    chart?.destroy();
    chart = undefined;
    chartRecords = [];
    chartCountry = "";
    currentRecords = [];
    sortColumn = null;
    updateSortIndicators();
}

function showSuggestions(items) {
    elements.suggestions.replaceChildren();
    for (const country of items) {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = country;
        option.addEventListener("click", () => {
            elements.country.value = country;
            elements.suggestions.replaceChildren();
        });
        elements.suggestions.append(option);
    }
}

function filterCountries() {
    const query = normalize(elements.country.value.trim());
    showSuggestions(countries.filter((country) => normalize(country).includes(query)));
}

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`La solicitud falló (${response.status}).`);
    return response.json();
}

async function loadCountries() {
    try {
        countries = await fetchJson(`${API_URL}${endpoints.countries}`);
        if (!Array.isArray(countries)) throw new Error("La respuesta de países no es válida.");
    } catch (error) {
        console.error("No se pudieron cargar los países:", error);
        setMessage("No se pudieron cargar los países. Verifique la conexión con el servidor.", "error");
    }
}

function renderTable(records) {
    currentRecords = [...records];
    const sortedRecords = [...currentRecords];
    if (sortColumn) {
        const direction = sortDirection === "ascending" ? 1 : -1;
        sortedRecords.sort((first, second) => direction * (first[sortColumn] - second[sortColumn]));
    }
    const numberFormat = isNominalGdp
        ? new Intl.NumberFormat("es-CR", { style: "currency", currency: "USD", maximumFractionDigits: 2 })
        : new Intl.NumberFormat("es-CR", { maximumFractionDigits: 2 });
    const rows = sortedRecords.map((record) => {
        const row = document.createElement("tr");
        for (const value of [record.pais, record.año, record.indicador, numberFormat.format(record.valor)]) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        }
        return row;
    });
    elements.tableBody.replaceChildren(...rows);
    updateSortIndicators();
}

function updateSortIndicators() {
    document.querySelectorAll("[data-sort-column]").forEach((header) => {
        const column = header.dataset.sortColumn;
        const isActive = column === sortColumn;
        header.setAttribute("aria-sort", isActive ? sortDirection : "none");
        const button = header.querySelector(".ordenar-columna");
        const arrow = button.querySelector(".sort-arrow");
        arrow.textContent = isActive ? (sortDirection === "ascending" ? "↑" : "↓") : "↕";
        button.setAttribute("aria-label", `Ordenar por ${column === "año" ? "año" : "valor"}${isActive ? `, actualmente ${sortDirection === "ascending" ? "ascendente" : "descendente"}` : ""}`);
    });
}

function sortTable(column) {
    if (sortColumn === column) {
        sortDirection = sortDirection === "ascending" ? "descending" : "ascending";
    } else {
        sortColumn = column;
        sortDirection = "ascending";
    }
    renderTable(currentRecords);
}

function renderChart(records, country) {
    chart?.destroy();
    chartRecords = records;
    chartCountry = country;
    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
    const mutedColor = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue("--grid").trim();
    chart = new Chart(elements.chartCanvas, {
        type: "line",
        data: {
            labels: records.map(({ año }) => año),
            datasets: [{
                label: `${records[0].indicador} de ${country}`,
                data: records.map(({ valor }) => valor),
                borderColor: "#2764a5",
                backgroundColor: "rgba(39, 100, 165, 0.12)",
                tension: 0.2,
                fill: true,
            }],
        },
        options: {
            responsive: true,
            color: mutedColor,
            plugins: {
                title: { display: true, text: `Evolución de ${records[0].indicador} de ${country}`, color: textColor },
            },
            scales: {
                x: {
                    title: { display: true, text: "Año", color: mutedColor },
                    ticks: { color: mutedColor },
                    grid: { color: gridColor },
                },
                y: {
                    beginAtZero: false,
                    title: { display: true, text: records[0].indicador, color: mutedColor },
                    grid: { color: gridColor },
                    ticks: {
                        color: mutedColor,
                        callback: (value) => new Intl.NumberFormat("es-CR", {
                            notation: "compact", maximumFractionDigits: 1,
                        }).format(value),
                    },
                },
            },
        },
    });
}

async function consultData() {
    const country = countries.find((item) => normalize(item) === normalize(elements.country.value.trim()));
    if (!country) {
        clearResults();
        setMessage("Seleccione un país de la lista.", "error");
        return;
    }

    const start = Number(elements.yearStart.value);
    const end = Number(elements.yearEnd.value);
    if (!elements.yearStart.value || !elements.yearEnd.value
        || !Number.isInteger(start) || !Number.isInteger(end)
        || start < YEAR_MIN || start > YEAR_MAX
        || end < YEAR_MIN || end > YEAR_MAX || start > end) {
        clearResults();
        setMessage(`Ingrese años válidos entre ${YEAR_MIN} y ${YEAR_MAX}.`, "error");
        return;
    }

    const params = new URLSearchParams({ pais: country, año_inicio: String(start), año_fin: String(end) });
    elements.submit.disabled = true;
    setMessage("Consultando datos…", "loading");
    try {
        const records = await fetchJson(`${API_URL}${endpoints.data}?${params}`);
        clearResults();
        if (!records.length) {
            setMessage("No se encontraron datos para el país y el período seleccionados.");
            return;
        }
        renderTable(records);
        renderChart(records, country);
        setMessage(`Se encontraron ${records.length} registros.`, "success");
    } catch (error) {
        console.error("Error al consultar los datos:", error);
        clearResults();
        setMessage("No se pudieron consultar los datos. Verifique la conexión con el servidor.", "error");
    } finally {
        elements.submit.disabled = false;
    }
}

elements.country.addEventListener("focus", filterCountries);
elements.country.addEventListener("input", filterCountries);
document.querySelectorAll(".ordenar-columna").forEach((button) => {
    button.addEventListener("click", () => sortTable(button.dataset.sort));
});
elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    consultData();
});
document.addEventListener("click", (event) => {
    if (!event.target.closest(".buscador-pais")) elements.suggestions.replaceChildren();
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") elements.suggestions.replaceChildren();
});
function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isNight = theme === "dark";
    elements.themeToggle.setAttribute("aria-pressed", String(isNight));
    const action = isNight ? "Activar modo día" : "Activar modo noche";
    elements.themeToggle.setAttribute("aria-label", action);
    elements.themeToggle.title = action;
    if (chartRecords.length) renderChart(chartRecords, chartCountry);
}

let savedTheme = "light";
try {
    savedTheme = localStorage.getItem("tema-interfaz") === "dark" ? "dark" : "light";
} catch {
    // El tema sigue funcionando aunque el navegador bloquee el almacenamiento local.
}
applyTheme(savedTheme);
elements.themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    try {
        localStorage.setItem("tema-interfaz", nextTheme);
    } catch {
        // La selección se mantiene activa en la página actual.
    }
});

loadCountries();
