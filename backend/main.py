"""API para consultar indicadores económicos por país y período."""

from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware

try:
    from .database import (
        get_countries,
        get_country_data,
        get_homicide_countries,
        get_homicide_data,
        get_nominal_gdp_countries,
        get_nominal_gdp_data,
    )
except ImportError:  # Permite ejecutar `uvicorn main:app` desde backend.
    from database import (
        get_countries,
        get_country_data,
        get_homicide_countries,
        get_homicide_data,
        get_nominal_gdp_countries,
        get_nominal_gdp_data,
    )

app = FastAPI(title="API de datos económicos", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET"],
    allow_headers=["*"],
)


@app.get("/")
def health_check() -> dict[str, str]:
    return {"mensaje": "API de datos económicos funcionando"}


@app.get("/api/paises")
def countries() -> list[str]:
    return get_countries()


@app.get("/api/pais/años")
def country_data_by_years(
    pais: str,
    año_inicio: int = Query(ge=0),
    año_fin: int = Query(ge=0),
) -> list[dict]:
    if año_inicio > año_fin:
        raise HTTPException(status_code=422, detail="El año inicial no puede superar el año final.")
    if pais not in get_countries():
        raise HTTPException(status_code=404, detail="País no encontrado.")
    return get_country_data(pais, año_inicio, año_fin)


@app.get("/api/pais/{pais}")
def country_data(pais: str) -> list[dict]:
    if pais not in get_countries():
        raise HTTPException(status_code=404, detail="País no encontrado.")
    return get_country_data(pais)


@app.get("/api/homicidios/paises")
def homicide_countries() -> list[str]:
    return get_homicide_countries()


@app.get("/api/homicidios/pais/años")
def homicide_data_by_years(
    pais: str,
    año_inicio: int = Query(ge=0),
    año_fin: int = Query(ge=0),
) -> list[dict]:
    if año_inicio > año_fin:
        raise HTTPException(status_code=422, detail="El año inicial no puede superar el año final.")
    if pais not in get_homicide_countries():
        raise HTTPException(status_code=404, detail="País no encontrado en los datos de homicidios.")
    return get_homicide_data(pais, año_inicio, año_fin)


@app.get("/api/pib-nominal/paises")
def nominal_gdp_countries() -> list[str]:
    return get_nominal_gdp_countries()


@app.get("/api/pib-nominal/pais/años")
def nominal_gdp_data_by_years(
    pais: str,
    año_inicio: int = Query(ge=0),
    año_fin: int = Query(ge=0),
) -> list[dict]:
    if año_inicio > año_fin:
        raise HTTPException(status_code=422, detail="El año inicial no puede superar el año final.")
    if pais not in get_nominal_gdp_countries():
        raise HTTPException(status_code=404, detail="País no encontrado en los datos de PIB nominal.")
    return get_nominal_gdp_data(pais, año_inicio, año_fin)
