"""Carga y consulta del conjunto de datos económicos."""

from pathlib import Path

import pandas as pd

DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "datos_economicos.csv"
HOMICIDES_DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "homicidios_cienmil.csv"
NOMINAL_GDP_DATA_PATH = Path(__file__).resolve().parent.parent / "data" / "pib_nominal.csv"
COLUMNS = ["pais", "año", "indicador", "valor"]


def load_data(path: Path = DATA_PATH) -> pd.DataFrame:
    """Lee el archivo exportado: encabezado CSV y filas separadas por tabulador."""
    frame = pd.read_csv(
        path,
        skiprows=1,
        sep="\t",
        names=COLUMNS,
        encoding="utf-8-sig",
    )
    frame["año"] = pd.to_numeric(frame["año"], errors="raise").astype("int64")
    frame["valor"] = pd.to_numeric(frame["valor"], errors="raise")
    return frame.dropna(subset=["pais", "indicador", "año", "valor"])


DATA = load_data()
HOMICIDES_DATA = load_data(HOMICIDES_DATA_PATH)
NOMINAL_GDP_DATA = load_data(NOMINAL_GDP_DATA_PATH)


def get_countries() -> list[str]:
    return sorted(DATA["pais"].dropna().unique().tolist())


def get_country_data(country: str, year_start: int | None = None, year_end: int | None = None) -> list[dict]:
    result = DATA.loc[DATA["pais"].eq(country)]
    if year_start is not None:
        result = result.loc[result["año"].ge(year_start)]
    if year_end is not None:
        result = result.loc[result["año"].le(year_end)]
    return result.to_dict(orient="records")


def get_homicide_countries() -> list[str]:
    return sorted(HOMICIDES_DATA["pais"].dropna().unique().tolist())


def get_homicide_data(country: str, year_start: int, year_end: int) -> list[dict]:
    result = HOMICIDES_DATA.loc[
        HOMICIDES_DATA["pais"].eq(country)
        & HOMICIDES_DATA["año"].between(year_start, year_end)
    ]
    return result.to_dict(orient="records")


def get_nominal_gdp_countries() -> list[str]:
    return sorted(NOMINAL_GDP_DATA["pais"].dropna().unique().tolist())


def get_nominal_gdp_data(country: str, year_start: int, year_end: int) -> list[dict]:
    result = NOMINAL_GDP_DATA.loc[
        NOMINAL_GDP_DATA["pais"].eq(country)
        & NOMINAL_GDP_DATA["año"].between(year_start, year_end)
    ]
    return result.to_dict(orient="records")
