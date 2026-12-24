(function initializeProjectLanguage() {
    const messages = {
        en: {
            "nav.pib": "GDP per capita",
            "nav.nominal": "Nominal GDP",
            "nav.homicides": "Homicides per 100,000 people",
            "nav.compare": "Compare countries",
            "nav.otherSections": "Other sections",
            "nav.homicidesShort": "Homicides",
            "pib.title": "GDP per capita in the 21st century",
            "pib.description": "Explore GDP per capita trends across countries.",
            "nominal.title": "Nominal GDP in the 21st century",
            "nominal.description": "Explore nominal GDP in current US dollars across countries.",
            "homicides.title": "Homicides per 100,000 people in the 21st century",
            "homicides.description": "Explore homicide rates across countries and years.",
            "compare.title": "Compare countries in the 21st century",
            "compare.description": "Choose an indicator, two countries, and a time period to compare their values.",
            "compare.setup": "Set up comparison",
            "compare.results": "Comparison results",
            "compare.firstCountryList": "Countries for the first selection",
            "compare.secondCountryList": "Countries for the second selection",
            "compare.firstCountry": "First country",
            "compare.secondCountry": "Compare with",
            "compare.secondTableHeading": "Second country",
            "compare.indicator": "Indicator",
            "compare.graph": "Chart comparing two countries",
            "compare.chartTitle": "{indicator} comparison",
            "compare.firstTable": "First country values",
            "compare.secondTable": "Second country values",
            "compare.noData": "No data for this period.",
            "compare.sameCountry": "Choose two different countries.",
            "compare.chooseCountries": "Choose both countries from the suggestions.",
            "compare.loading": "Loading data…",
            "compare.complete": "Comparing {first} and {second}: {count} records.",
            "compare.noResults": "No data was found for the selected countries and period.",
            "compare.error": "The data could not be loaded. Check your connection.",
            "compare.loadError": "The country list could not be loaded. Check your connection.",
            "form.consult": "Search",
            "form.queryTitle": "Query data",
            "form.compare": "Compare",
            "form.country": "Country",
            "form.availableCountries": "Available countries",
            "form.yearStart": "Start year",
            "form.yearEnd": "End year",
            "form.selectCountry": "Select a country",
            "form.result": "Query results",
            "table.country": "Country",
            "table.year": "Year",
            "table.indicator": "Indicator",
            "table.value": "Value",
            "table.pibCaption": "GDP per capita data",
            "table.nominalCaption": "Nominal GDP in current US dollars",
            "table.homicideCaption": "Homicides per 100,000 people",
            "chart.pib": "GDP per capita chart",
            "chart.nominal": "Nominal GDP chart in US dollars",
            "chart.homicides": "Homicides per 100,000 people chart",
            "message.selectCountry": "Choose a country from the list.",
            "message.invalidYears": "Enter valid years between {min} and {max}.",
            "message.noResults": "No data was found for the selected country and period.",
            "message.records": "Found {count} records.",
            "message.loadError": "The country list could not be loaded. Check that the server is running.",
            "message.queryError": "The data could not be loaded. Check your connection to the server.",
            "chart.evolution": "{indicator} over time in {country}",
            "sort.year": "Sort by year",
            "sort.value": "Sort by value",
            "sort.current": ", currently {direction}",
            "sort.ascending": "ascending",
            "sort.descending": "descending",
            "indicator.pib": "GDP per capita",
            "indicator.nominal": "Nominal GDP (current US$)",
            "indicator.homicides": "Homicides per 100,000 people",
            "language.label": "Language",
            "language.change": "Choose language",
            "theme.night": "Turn on dark mode",
            "theme.day": "Turn on light mode",
        },
        es: {
            "nav.pib": "PIB per cápita",
            "nav.nominal": "PIB nominal",
            "nav.homicides": "Homicidios por cada 100.000 habitantes",
            "nav.compare": "Comparar países",
            "nav.otherSections": "Otras secciones",
            "nav.homicidesShort": "Homicidios",
            "pib.title": "PIB per cápita en el siglo XXI",
            "pib.description": "Consulte la evolución del PIB per cápita de diferentes países.",
            "nominal.title": "PIB nominal en el siglo XXI",
            "nominal.description": "Consulte la evolución del PIB nominal en dólares estadounidenses a precios actuales.",
            "homicides.title": "Homicidios por cada 100.000 habitantes en el siglo XXI",
            "homicides.description": "Consulte la evolución de la tasa de homicidios por país y período.",
            "compare.title": "Comparar países en el siglo XXI",
            "compare.description": "Elija un indicador, dos países y un período para comparar sus valores.",
            "compare.setup": "Configurar comparación",
            "compare.results": "Resultados de la comparación",
            "compare.firstCountryList": "Países para la primera selección",
            "compare.secondCountryList": "Países para la segunda selección",
            "compare.firstCountry": "Primer país",
            "compare.secondCountry": "Comparar con",
            "compare.secondTableHeading": "Segundo país",
            "compare.indicator": "Indicador",
            "compare.graph": "Gráfico comparativo entre dos países",
            "compare.chartTitle": "Comparación de {indicator}",
            "compare.firstTable": "Valores del primer país",
            "compare.secondTable": "Valores del segundo país",
            "compare.noData": "Sin datos para este período.",
            "compare.sameCountry": "Seleccione dos países diferentes.",
            "compare.chooseCountries": "Seleccione ambos países de las sugerencias.",
            "compare.loading": "Consultando datos…",
            "compare.complete": "Comparación de {first} y {second}: {count} registros.",
            "compare.noResults": "No se encontraron datos para los países y el período seleccionados.",
            "compare.error": "No se pudieron consultar los datos. Verifique la conexión con el servidor.",
            "compare.loadError": "No se pudieron cargar los países. Verifique la conexión con el servidor.",
            "form.consult": "Consultar",
            "form.queryTitle": "Consultar datos",
            "form.compare": "Comparar",
            "form.country": "País",
            "form.availableCountries": "Países disponibles",
            "form.yearStart": "Año inicial",
            "form.yearEnd": "Año final",
            "form.selectCountry": "Seleccionar país",
            "form.result": "Resultados de la consulta",
            "table.country": "País",
            "table.year": "Año",
            "table.indicator": "Indicador",
            "table.value": "Valor",
            "table.pibCaption": "Datos del PIB per cápita",
            "table.nominalCaption": "PIB nominal en dólares estadounidenses a precios actuales",
            "table.homicideCaption": "Tasa de homicidios por cada 100.000 habitantes",
            "chart.pib": "Gráfico del PIB per cápita",
            "chart.nominal": "Gráfico del PIB nominal en dólares estadounidenses",
            "chart.homicides": "Gráfico de homicidios por cada 100.000 habitantes",
            "message.selectCountry": "Seleccione un país de la lista.",
            "message.invalidYears": "Ingrese años válidos entre {min} y {max}.",
            "message.noResults": "No se encontraron datos para el país y el período seleccionados.",
            "message.records": "Se encontraron {count} registros.",
            "message.loadError": "No se pudieron cargar los países. Verifique que el servidor esté funcionando.",
            "message.queryError": "No se pudieron consultar los datos. Verifique la conexión con el servidor.",
            "chart.evolution": "Evolución de {indicator} de {country}",
            "sort.year": "Ordenar por año",
            "sort.value": "Ordenar por valor",
            "sort.current": ", actualmente {direction}",
            "sort.ascending": "ascendente",
            "sort.descending": "descendente",
            "indicator.pib": "PIB per cápita",
            "indicator.nominal": "PIB nominal (US$ a precios actuales)",
            "indicator.homicides": "Homicidios por cada 100.000 habitantes",
            "language.label": "Idioma",
            "language.change": "Elegir idioma",
            "theme.night": "Activar modo noche",
            "theme.day": "Activar modo día",
        },
    };

    const normalizeCountry = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("en");
    const regionNames = new Map();
    const countryNamesToCodes = new Map();
    const englishRegions = new Intl.DisplayNames(["en"], { type: "region", fallback: "code" });
    const spanishRegions = new Intl.DisplayNames(["es"], { type: "region", fallback: "code" });
    for (let first = 65; first <= 90; first += 1) {
        for (let second = 65; second <= 90; second += 1) {
            const code = String.fromCharCode(first, second);
            const englishName = englishRegions.of(code);
            const spanishName = spanishRegions.of(code);
            if (englishName && spanishName && englishName !== code && spanishName !== code) {
                regionNames.set(code, { en: englishName, es: spanishName });
                countryNamesToCodes.set(normalizeCountry(englishName), code);
                countryNamesToCodes.set(normalizeCountry(spanishName), code);
            }
        }
    }

    const countryCodeAliases = {
        "macao sar, china": "MO",
        "región administrativa especial de macao, china": "MO",
        "hong kong sar, china": "HK",
        "región administrativa especial de hong kong, china": "HK",
        "united states virgin islands": "VI",
        "virgin islands (u.s.)": "VI",
        "british virgin islands": "VG",
        "virgin islands (british)": "VG",
        "sint maarten (dutch part)": "SX",
        "bahamas, the": "BS",
        "gambia, the": "GM",
        "congo, dem. rep.": "CD",
        "congo, rep.": "CG",
        "korea, rep.": "KR",
        "korea, dem. people's rep.": "KP",
        "iran, islamic rep.": "IR",
        "egypt, arab rep.": "EG",
        "yemen, rep.": "YE",
        "venezuela, rb": "VE",
        "micronesia, fed. sts.": "FM",
        "lao pdr": "LA",
        "slovak republic": "SK",
        "russian federation": "RU",
        "kyrgyz republic": "KG",
        "turkiye": "TR",
        "côte d'ivoire": "CI",
        "cote d'ivoire": "CI",
        "congo, república del": "CG",
        "congo, república democrática del": "CD",
        "cabo verde": "CV",
        "north macedonia": "MK",
        "st. lucia": "LC",
        "st. kitts and nevis": "KN",
        "st. vincent and the grenadines": "VC",
        "são tomé and principe": "ST",
        "sao tome and principe": "ST",
        "eswatini": "SZ",
        "swaziland": "SZ",
        "brunei darussalam": "BN",
        "curacao": "CW",
        "west bank and gaza": "PS",
        "corea, república de": "KR",
        "egipto, república árabe de": "EG",
        "hong kong, región administrativa especial": "HK",
        "irán, república islámica del": "IR",
        "islas vírgenes (ee.uu.)": "VI",
        "islas virgenes (ee.uu.)": "VI",
        "micronesia (estados federados de)": "FM",
        "yemen, rep. del": "YE",
        "micronesia (country)": "FM",
        "somalia, fed. rep.": "SO",
        "puerto rico (us)": "PR",
        "isla de san martín (parte francesa)": "MF",
        "st. martin (french part)": "MF",
    };
    const countryCodes = new Map(Object.entries(countryCodeAliases).map(([name, code]) => [normalizeCountry(name), code]));
    const specialCountryNames = new Map([
        ["channel islands", { en: "Channel Islands", es: "Islas del Canal" }],
        ["islas del canal", { en: "Channel Islands", es: "Islas del Canal" }],
        ["east asia & pacific (excluding high income)", { en: "East Asia & Pacific (excluding high income)", es: "Asia oriental y el Pacífico (excluidos los países de ingreso alto)" }],
        ["east asia & pacific (ida & ibrd countries)", { en: "East Asia & Pacific (IDA & IBRD countries)", es: "Asia oriental y el Pacífico (países de la AIF y el BIRF)" }],
        ["europe & central asia (excluding high income)", { en: "Europe & Central Asia (excluding high income)", es: "Europa y Asia central (excluidos los países de ingreso alto)" }],
        ["europe & central asia (ida & ibrd countries)", { en: "Europe & Central Asia (IDA & IBRD countries)", es: "Europa y Asia central (países de la AIF y el BIRF)" }],
        ["fragility, conflict, and violence (fcv) situations", { en: "Fragility, Conflict, and Violence (FCV) situations", es: "Situaciones de fragilidad, conflicto y violencia" }],
        ["heavily indebted poor countries (hipc)", { en: "Heavily indebted poor countries (HIPC)", es: "Países pobres muy endeudados (PPME)" }],
        ["latin america & caribbean (excluding high income)", { en: "Latin America & Caribbean (excluding high income)", es: "América Latina y el Caribe (excluidos los países de ingreso alto)" }],
        ["latin america & the caribbean (ida & ibrd countries)", { en: "Latin America & the Caribbean (IDA & IBRD countries)", es: "América Latina y el Caribe (países de la AIF y el BIRF)" }],
        ["middle east, north africa, afghanistan & pakistan", { en: "Middle East, North Africa, Afghanistan & Pakistan", es: "Oriente Medio, Norte de África, Afganistán y Pakistán" }],
        ["middle east, north africa, afghanistan & pakistan (excluding high income)", { en: "Middle East, North Africa, Afghanistan & Pakistan (excluding high income)", es: "Oriente Medio, Norte de África, Afganistán y Pakistán (excluidos los países de ingreso alto)" }],
        ["middle east, north africa, afghanistan & pakistan (ida & ibrd)", { en: "Middle East, North Africa, Afghanistan & Pakistan (IDA & IBRD)", es: "Oriente Medio, Norte de África, Afganistán y Pakistán (AIF y BIRF)" }],
        ["pacific island small states", { en: "Pacific island small states", es: "Pequeños Estados insulares del Pacífico" }],
        ["south asia (ida & ibrd)", { en: "South Asia (IDA & IBRD)", es: "Asia meridional (AIF y BIRF)" }],
        ["sub-saharan africa (excluding high income)", { en: "Sub-Saharan Africa (excluding high income)", es: "África subsahariana (excluidos los países de ingreso alto)" }],
        ["sub-saharan africa (ida & ibrd countries)", { en: "Sub-Saharan Africa (IDA & IBRD countries)", es: "África subsahariana (países de la AIF y el BIRF)" }],
    ]);

    const countryName = (name, language = currentLanguage) => {
        const normalized = normalizeCountry(name);
        const code = countryCodes.get(normalized) || countryNamesToCodes.get(normalized);
        if (code && regionNames.has(code)) return regionNames.get(code)[language];
        if (specialCountryNames.has(normalized)) return specialCountryNames.get(normalized)[language];
        if (normalized === "kosovo") return "Kosovo";
        return name;
    };

    const indicatorName = (name) => {
        const normalized = normalizeCountry(name);
        if (normalized === "pib per capita" || normalized === "gdp per capita") return translate("indicator.pib");
        if (normalized.includes("pib nominal") || normalized.includes("nominal gdp")) return translate("indicator.nominal");
        if (normalized.includes("homicidios por cada 100.000") || normalized.includes("homicides per 100,000")) {
            return translate("indicator.homicides");
        }
        return name;
    };

    let currentLanguage = "en";
    try {
        currentLanguage = sessionStorage.getItem("idioma-interfaz") === "es" ? "es" : "en";
    } catch {
        currentLanguage = "en";
    }

    const translate = (key, values = {}) => {
        let message = messages[currentLanguage][key] || messages.en[key] || key;
        for (const [name, value] of Object.entries(values)) message = message.replaceAll(`{${name}}`, value);
        return message;
    };

    function applyLanguage() {
        document.documentElement.lang = currentLanguage;
        document.querySelectorAll("[data-i18n]").forEach((element) => {
            element.textContent = translate(element.dataset.i18n);
        });
        document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
            element.placeholder = translate(element.dataset.i18nPlaceholder);
        });
        document.querySelectorAll("[data-i18n-content]").forEach((element) => {
            element.content = translate(element.dataset.i18nContent);
        });
        document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
            element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
        });
        document.querySelectorAll("[data-i18n-title]").forEach((element) => {
            element.title = translate(element.dataset.i18nTitle);
        });
        const selector = document.getElementById("languageSelect");
        if (selector) selector.value = currentLanguage;
        document.dispatchEvent(new CustomEvent("languagechange", { detail: { language: currentLanguage } }));
    }

    window.projectI18n = {
        t: translate,
        countryName,
        indicatorName,
        get language() { return currentLanguage; },
    };

    const selector = document.getElementById("languageSelect");
    if (selector) {
        selector.value = currentLanguage;
        selector.addEventListener("change", () => {
            currentLanguage = selector.value === "es" ? "es" : "en";
            try {
                sessionStorage.setItem("idioma-interfaz", currentLanguage);
            } catch {
                // El idioma se aplica a la página actual aunque el almacenamiento esté bloqueado.
            }
            applyLanguage();
        });
    }
    applyLanguage();
})();
