# ProyectoDatos

Aplicación web para consultar el PIB per cápita, el PIB nominal y la tasa de homicidios por cada 100.000 habitantes. La API está en `backend/`, las interfaces estáticas en `frontend/` y los archivos fuente en `data/`.

## API

Desde la carpeta `backend`, instale las dependencias y ejecute:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

La API queda disponible en `http://127.0.0.1:8000`; su documentación interactiva está en `/docs`.

## Interfaz

Abra `frontend/index.html` desde un servidor web estático para consultar el PIB per cápita, `frontend/pib-nominal.html` para el PIB nominal, `frontend/homicidios.html` para consultar la tasa de homicidios, o `frontend/comparar.html` para comparar dos países en cualquiera de esos indicadores. Las páginas enlazan entre sí, abren en inglés por defecto y permiten cambiar a español desde el selector superior izquierdo. Usan la API publicada configurada en `frontend/app.js` y Chart.js desde jsDelivr.

## Datos

Cada archivo contiene una línea de encabezado y registros tabulados con país, año, indicador y valor. El backend normaliza los tipos de año y valor al cargar los tres conjuntos.

Las rutas de homicidios son `/api/homicidios/paises` y `/api/homicidios/pais/años`; las rutas de PIB nominal son `/api/pib-nominal/paises` y `/api/pib-nominal/pais/años`. Las rutas por período aceptan `pais`, `año_inicio` y `año_fin`. Para que la interfaz pública use nuevas rutas, hay que publicar la versión actualizada del backend en el servicio configurado en `frontend/app.js`.
