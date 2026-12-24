const API_URL = "https://proyect-data-xix-api.onrender.com";
const YEAR_MIN = 2000;
const YEAR_MAX = 2025;
const datasets = {
    pib: {
        countries: "/api/paises",
        data: "/api/pais/años",
        label: "indicator.pib",
    },
    "pib-nominal": {
        countries: "/api/pib-nominal/paises",
        data: "/api/pib-nominal/pais/años",
        label: "indicator.nominal",
    },
    homicidios: {
        countries: "/api/homicidios/paises",
        data: "/api/homicidios/pais/años",
        label: "indicator.homicides",
    },
};

const elements = {
    dataset: document.getElementById("indicador"),
    countryOne: document.getElementById("paisUno"),
    suggestionsOne: document.getElementById("sugerenciasPaisUno"),
    countryTwo: document.getElementById("paisDos"),
    suggestionsTwo: document.getElementById("sugerenciasPaisDos"),
    yearStart: document.getElementById("añoInicio"),
    yearEnd: document.getElementById("añoFin"),
    form: document.getElementById("formularioComparacion"),
    submit: document.getElementById("comparar"),
    message: document.getElementById("resultadoComparacion"),
    chartCanvas: document.getElementById("graficoComparacion"),
    countryOneHeading: document.getElementById("encabezadoPaisUno"),
    countryTwoHeading: document.getElementById("encabezadoPaisDos"),
    countryOneBody: document.getElementById("datosPaisUno"),
    countryTwoBody: document.getElementById("datosPaisDos"),
    themeToggle: document.getElementById("themeToggle"),
};

let chart;
let lastChartData;
let countries = [];
let selectedCountryOne = "";
let selectedCountryTwo = "";
let hasCompared = false;
const tableRecords = { one: [], two: [] };
const sortStates = {
    one: { column: null, direction: "ascending" },
    two: { column: null, direction: "ascending" },
};
const translate = (key, values) => window.projectI18n.t(key, values);
const displayCountry = (country) => window.projectI18n.countryName(country);

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`La solicitud falló (${response.status}).`);
    return response.json();
}

let messageState = { key: "", state: "", values: {} };
function setMessage(key, state = "", values = {}) {
    messageState = { key, state, values };
    elements.message.textContent = key ? translate(key, values) : "";
    elements.message.dataset.state = state;
}

function normalize(value) {
    return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es");
}

function resolveCountry(value) {
    const normalized = normalize(value.trim());
    return countries.find((country) => normalize(country) === normalized
        || normalize(displayCountry(country)) === normalized);
}

function matchCountryAcrossDatasets(previousCountry, previousLabel) {
    if (!previousCountry) return "";
    return countries.find((country) => normalize(displayCountry(country)) === previousLabel)
        || countries.find((country) => normalize(country) === normalize(previousCountry))
        || "";
}

function filterCountries(key) {
    const input = key === "one" ? elements.countryOne : elements.countryTwo;
    const suggestions = key === "one" ? elements.suggestionsOne : elements.suggestionsTwo;
    const query = normalize(input.value.trim());
    const matches = countries.filter((country) => normalize(displayCountry(country)).includes(query));
    suggestions.replaceChildren();
    for (const country of matches) {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = displayCountry(country);
        option.setAttribute("role", "option");
        option.addEventListener("click", () => {
            input.value = displayCountry(country);
            if (key === "one") selectedCountryOne = country;
            else selectedCountryTwo = country;
            suggestions.replaceChildren();
        });
        suggestions.append(option);
    }
}

async function loadCountries() {
    const previousOne = resolveCountry(elements.countryOne.value);
    const previousTwo = resolveCountry(elements.countryTwo.value);
    const previousOneLabel = previousOne ? normalize(displayCountry(previousOne)) : "";
    const previousTwoLabel = previousTwo ? normalize(displayCountry(previousTwo)) : "";
    elements.dataset.disabled = true;
    elements.countryOne.disabled = true;
    elements.countryTwo.disabled = true;
    try {
        const config = datasets[elements.dataset.value];
        countries = await fetchJson(`${API_URL}${config.countries}`);
        if (!Array.isArray(countries) || countries.length === 0) {
            throw new Error("No countries returned for this indicator.");
        }
        const countryOne = matchCountryAcrossDatasets(previousOne, previousOneLabel);
        const countryTwo = matchCountryAcrossDatasets(previousTwo, previousTwoLabel);
        selectedCountryOne = countryOne;
        selectedCountryTwo = countryTwo;
        elements.countryOne.value = countryOne ? displayCountry(countryOne) : "";
        elements.countryTwo.value = countryTwo ? displayCountry(countryTwo) : "";
        elements.suggestionsOne.replaceChildren();
        elements.suggestionsTwo.replaceChildren();
        setMessage("");
    } catch (error) {
        console.error("No se pudieron cargar los países:", error);
        setMessage("compare.loadError", "error");
    } finally {
        elements.countryOne.disabled = false;
        elements.countryTwo.disabled = false;
        elements.dataset.disabled = false;
    }
}

function updateSortIndicators(key) {
    document.querySelectorAll(`[data-table="${key}"][data-sort-column]`).forEach((header) => {
        const column = header.dataset.sortColumn;
        const state = sortStates[key];
        const isActive = state.column === column;
        header.setAttribute("aria-sort", isActive ? state.direction : "none");
        const button = header.querySelector(".ordenar-columna");
        button.querySelector(".sort-arrow").textContent = isActive
            ? (state.direction === "ascending" ? "↑" : "↓")
            : "↕";
        const label = translate(column === "año" ? "sort.year" : "sort.value");
        const direction = translate(state.direction === "ascending" ? "sort.ascending" : "sort.descending");
        button.setAttribute("aria-label", `${label}${isActive ? translate("sort.current", { direction }) : ""}`);
    });
}

function renderCountryTable(key, body, records) {
    tableRecords[key] = [...records];
    const state = sortStates[key];
    const sortedRecords = [...tableRecords[key]];
    if (state.column) {
        const direction = state.direction === "ascending" ? 1 : -1;
        sortedRecords.sort((first, second) => direction * (first[state.column] - second[state.column]));
    }
    const numberFormat = new Intl.NumberFormat(window.projectI18n.language === "es" ? "es-CR" : "en-US", { maximumFractionDigits: 2 });
    if (sortedRecords.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");
        cell.colSpan = 2;
        cell.textContent = translate("compare.noData");
        row.append(cell);
        body.replaceChildren(row);
        updateSortIndicators(key);
        return;
    }

    const rows = sortedRecords.map(({ año, valor }) => {
        const row = document.createElement("tr");
        const yearCell = document.createElement("td");
        const valueCell = document.createElement("td");
        yearCell.textContent = año;
        valueCell.textContent = numberFormat.format(valor);
        row.append(yearCell, valueCell);
        return row;
    });
    body.replaceChildren(...rows);
    updateSortIndicators(key);
}

function sortTable(key, column) {
    const state = sortStates[key];
    if (state.column === column) {
        state.direction = state.direction === "ascending" ? "descending" : "ascending";
    } else {
        state.column = column;
        state.direction = "ascending";
    }
    const body = key === "one" ? elements.countryOneBody : elements.countryTwoBody;
    renderCountryTable(key, body, tableRecords[key]);
}

function renderChart(firstRecords, secondRecords, firstCountry, secondCountry, indicatorLabel) {
    chart?.destroy();
    lastChartData = [firstRecords, secondRecords, firstCountry, secondCountry, indicatorLabel];
    const visibleFirstCountry = displayCountry(firstCountry);
    const visibleSecondCountry = displayCountry(secondCountry);
    const visibleIndicator = translate(indicatorLabel);
    const years = [...new Set([
        ...firstRecords.map(({ año }) => año),
        ...secondRecords.map(({ año }) => año),
    ])].sort((first, second) => first - second);
    const firstValues = new Map(firstRecords.map(({ año, valor }) => [año, valor]));
    const secondValues = new Map(secondRecords.map(({ año, valor }) => [año, valor]));
    const textColor = getComputedStyle(document.documentElement).getPropertyValue("--text").trim();
    const mutedColor = getComputedStyle(document.documentElement).getPropertyValue("--muted").trim();
    const gridColor = getComputedStyle(document.documentElement).getPropertyValue("--grid").trim();

    chart = new Chart(elements.chartCanvas, {
        type: "line",
        data: {
            labels: years,
            datasets: [
                {
                    label: visibleFirstCountry,
                    data: years.map((year) => firstValues.get(year) ?? null),
                    borderColor: "#3982c4",
                    backgroundColor: "#3982c4",
                    tension: 0.2,
                    spanGaps: false,
                },
                {
                    label: visibleSecondCountry,
                    data: years.map((year) => secondValues.get(year) ?? null),
                    borderColor: "#e18b4b",
                    backgroundColor: "#e18b4b",
                    tension: 0.2,
                    spanGaps: false,
                },
            ],
        },
        options: {
            responsive: true,
            color: mutedColor,
            plugins: {
                title: { display: true, text: translate("compare.chartTitle", { indicator: visibleIndicator }), color: textColor },
                legend: { labels: { color: mutedColor } },
            },
            scales: {
                x: {
                    title: { display: true, text: translate("table.year"), color: mutedColor },
                    ticks: { color: mutedColor },
                    grid: { color: gridColor },
                },
                y: {
                    beginAtZero: false,
                    title: { display: true, text: visibleIndicator, color: mutedColor },
                    ticks: {
                        color: mutedColor,
                        callback: (value) => new Intl.NumberFormat(window.projectI18n.language === "es" ? "es-CR" : "en-US", {
                            notation: "compact", maximumFractionDigits: 1,
                        }).format(value),
                    },
                    grid: { color: gridColor },
                },
            },
        },
    });
}

async function compareCountries() {
    const firstCountry = resolveCountry(elements.countryOne.value);
    const secondCountry = resolveCountry(elements.countryTwo.value);
    const start = Number(elements.yearStart.value);
    const end = Number(elements.yearEnd.value);
    if (!firstCountry || !secondCountry) {
        setMessage("compare.chooseCountries", "error");
        return;
    }
    if (firstCountry === secondCountry) {
        setMessage("compare.sameCountry", "error");
        return;
    }
    if (!elements.yearStart.value || !elements.yearEnd.value
        || !Number.isInteger(start) || !Number.isInteger(end)
        || start < YEAR_MIN || start > YEAR_MAX
        || end < YEAR_MIN || end > YEAR_MAX || start > end) {
        setMessage("message.invalidYears", "error", { min: YEAR_MIN, max: YEAR_MAX });
        return;
    }

    const config = datasets[elements.dataset.value];
    const makeUrl = (country) => {
        const params = new URLSearchParams({ pais: country, año_inicio: String(start), año_fin: String(end) });
        return `${API_URL}${config.data}?${params}`;
    };
    elements.submit.disabled = true;
    setMessage("compare.loading", "loading");
    try {
        const [firstRecords, secondRecords] = await Promise.all([
            fetchJson(makeUrl(firstCountry)),
            fetchJson(makeUrl(secondCountry)),
        ]);
        elements.countryOneHeading.textContent = displayCountry(firstCountry);
        elements.countryTwoHeading.textContent = displayCountry(secondCountry);
        hasCompared = true;
        selectedCountryOne = firstCountry;
        selectedCountryTwo = secondCountry;
        sortStates.one.column = null;
        sortStates.two.column = null;
        renderCountryTable("one", elements.countryOneBody, firstRecords);
        renderCountryTable("two", elements.countryTwoBody, secondRecords);
        if (firstRecords.length || secondRecords.length) {
            renderChart(firstRecords, secondRecords, firstCountry, secondCountry, config.label);
            setMessage("compare.complete", "success", {
                first: displayCountry(firstCountry),
                second: displayCountry(secondCountry),
                count: firstRecords.length + secondRecords.length,
            });
        } else {
            chart?.destroy();
            chart = undefined;
            lastChartData = undefined;
            setMessage("compare.noResults");
        }
    } catch (error) {
        console.error("No se pudo completar la comparación:", error);
        chart?.destroy();
        chart = undefined;
        lastChartData = undefined;
        setMessage("compare.error", "error");
    } finally {
        elements.submit.disabled = false;
    }
}

function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const isNight = theme === "dark";
    elements.themeToggle.setAttribute("aria-pressed", String(isNight));
    const action = translate(isNight ? "theme.day" : "theme.night");
    elements.themeToggle.setAttribute("aria-label", action);
    elements.themeToggle.title = action;
    if (lastChartData) renderChart(...lastChartData);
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

for (const [key, input] of [["one", elements.countryOne], ["two", elements.countryTwo]]) {
    input.addEventListener("focus", () => filterCountries(key));
    input.addEventListener("input", () => {
        if (key === "one") selectedCountryOne = "";
        else selectedCountryTwo = "";
        filterCountries(key);
    });
}
document.querySelectorAll(".ordenar-columna").forEach((button) => {
    button.addEventListener("click", () => sortTable(button.dataset.table, button.dataset.sort));
});
document.addEventListener("click", (event) => {
    if (!elements.countryOne.closest(".buscador-pais").contains(event.target)) {
        elements.suggestionsOne.replaceChildren();
    }
    if (!elements.countryTwo.closest(".buscador-pais").contains(event.target)) {
        elements.suggestionsTwo.replaceChildren();
    }
});
document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        elements.suggestionsOne.replaceChildren();
        elements.suggestionsTwo.replaceChildren();
    }
});
elements.dataset.addEventListener("change", () => loadCountries());
elements.form.addEventListener("submit", (event) => {
    event.preventDefault();
    compareCountries();
});
loadCountries();
document.addEventListener("languagechange", () => {
    const action = translate(document.documentElement.dataset.theme === "dark" ? "theme.day" : "theme.night");
    elements.themeToggle.setAttribute("aria-label", action);
    elements.themeToggle.title = action;
    elements.countryOne.value = selectedCountryOne ? displayCountry(selectedCountryOne) : "";
    elements.countryTwo.value = selectedCountryTwo ? displayCountry(selectedCountryTwo) : "";
    elements.suggestionsOne.replaceChildren();
    elements.suggestionsTwo.replaceChildren();
    if (messageState.key === "compare.complete") {
        setMessage(messageState.key, messageState.state, {
            first: displayCountry(selectedCountryOne),
            second: displayCountry(selectedCountryTwo),
            count: messageState.values.count,
        });
    } else if (messageState.key) setMessage(messageState.key, messageState.state, messageState.values);
    if (hasCompared) {
        elements.countryOneHeading.textContent = selectedCountryOne ? displayCountry(selectedCountryOne) : elements.countryOneHeading.textContent;
        renderCountryTable("one", elements.countryOneBody, tableRecords.one);
        elements.countryTwoHeading.textContent = selectedCountryTwo ? displayCountry(selectedCountryTwo) : elements.countryTwoHeading.textContent;
        renderCountryTable("two", elements.countryTwoBody, tableRecords.two);
    }
    if (lastChartData) renderChart(...lastChartData);
});
