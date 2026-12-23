# ProyectoDatos

Aplicación web para consultar el PIB per cápita y la tasa de homicidios por cada 100.000 habitantes. La API está en `backend/`, las interfaces estáticas en `frontend/` y los archivos fuente en `data/`.

## API

Desde la carpeta `backend`, instale las dependencias y ejecute:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

La API queda disponible en `http://127.0.0.1:8000`; su documentación interactiva está en `/docs`.

## Interfaz

Abra `frontend/index.html` desde un servidor web estático para consultar el PIB, o `frontend/homicidios.html` para consultar la tasa de homicidios. El botón de la página principal enlaza a homicidios. Ambas páginas usan la API publicada configurada en `frontend/app.js` y Chart.js desde jsDelivr.

## Datos

Cada archivo contiene una línea de encabezado y registros tabulados con país, año, indicador y valor. El backend normaliza los tipos de año y valor al cargar los dos conjuntos.

Las rutas de homicidios son `/api/homicidios/paises` y `/api/homicidios/pais/años`, que acepta `pais`, `año_inicio` y `año_fin`. Para que la interfaz pública las use, hay que publicar la versión actualizada del backend en el servicio configurado en `frontend/app.js`.
