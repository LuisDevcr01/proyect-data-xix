const API_URL = "https://proyect-data-xix-api.onrender.com";
const YEAR_MIN = 2000;
const YEAR_MAX = 2025;
const dataset = document.body.dataset.dataset || "pib";
const isHomicides = dataset === "homicidios";
const countriesEndpoint = isHomicides ? "/api/homicidios/paises" : "/api/paises";
const dataEndpoint = isHomicides ? "/api/homicidios/pais/años" : "/api/pais/años";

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
};

let countries = [];
let chart;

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
        countries = await fetchJson(`${API_URL}${countriesEndpoint}`);
        if (!Array.isArray(countries)) throw new Error("La respuesta de países no es válida.");
    } catch (error) {
        console.error("No se pudieron cargar los países:", error);
        setMessage("No se pudieron cargar los países. Verifique la conexión con el servidor.", "error");
    }
}

function renderTable(records) {
    const numberFormat = new Intl.NumberFormat("es-CR", { maximumFractionDigits: 1 });
    const rows = records.map((record) => {
        const row = document.createElement("tr");
        for (const value of [record.pais, record.año, record.indicador, numberFormat.format(record.valor)]) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.append(cell);
        }
        return row;
    });
    elements.tableBody.replaceChildren(...rows);
}

function renderChart(records, country) {
    chart?.destroy();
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
            plugins: {
                title: { display: true, text: `Evolución de ${records[0].indicador} de ${country}` },
            },
            scales: {
                x: { title: { display: true, text: "Año" } },
                y: {
                    beginAtZero: false,
                    title: { display: true, text: records[0].indicador },
                    ticks: {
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
        const records = await fetchJson(`${API_URL}${dataEndpoint}?${params}`);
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

loadCountries();
