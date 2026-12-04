# Focus HSE — Rutograma DTM / Panorama de Riesgos Viales

Herramienta técnica de **Focus HSE** para diseñar, validar y emitir **Panoramas de Riesgos Viales / Rutogramas DTM** en operaciones **Oil & Gas** (Perforación, Workover, Pulling, Fractura y movimientos de cargas sobredimensionadas).

## Funcionalidades principales

- **Cabecera Técnica DTM:** Operadora (listado Perú y Argentina + texto libre), Lote/Yacimiento, Equipo a movilizar, Origen/Destino, Sentido (*Ida / Retorno / Entre pozos*), Dimensiones críticas del convoy (altura con cama baja, ancho, largo, peso/eje) y Firmas de aprobación (HSE, Rig Move, Company Man).
- **Validación automática de alturas libres y paso:** alerta inmediata de `COLISIÓN`, `MARGEN CRÍTICO` o `ALTURA LIBRE OK` en cruces aéreos (cables MT/AT, pipe racks, puentes), angostamientos y alcantarillas.
- **Constructor Maestro–Detalle de Puntos Críticos:** lista escaneable + editor enfocado en 2 pestañas, categorías con íconos, controles operativos rápidos, foto principal compartida (Ida/Retorno) + foto opcional específica de Retorno con compresión automática.
- **Rastreador GPS embebido gratuito + Mapa Vial y Satélite:** grabación en vivo con cálculo de progresiva `Km+m`, captura rápida en campo, trazado por clic en mapa, importación/exportación `.gpx`, capas **Esri World Street Map** y **Esri World Imagery (Satélite)** + fallback SVG offline.
- **Exportación profesional y plantillas:** vista previa en tiempo real **A4 Horizontal (Landscape)** con encabezado Focus HSE repetido en cada página, exportación a **PDF** y **Excel/CSV**, persistencia `.panr.json` y **Plantillas por Lote**.
- **100% Standalone / Portable:** funciona directamente en GitHub Pages (HTTPS para GPS móvil en campo) o como archivo único distribuible por USB (`dist/DISTRIBUIBLE_USB/ABRIR_PANORAMA_RIESGOS_RUTA.html`).

## Uso local y compilación protegida

1. Abrir `index.html` (o ejecutar `abrir_panorama.bat`).
2. Para editar código fuente (carpeta local `src_dev/`) y recompilar la versión web protegida + paquete USB offline:
   ```bash
   node tools/build_protected.js
   ```

---

**Autor:** Nelson Adrián Arca Godoy — Focus HSE  
Ingeniero Químico CIP 182479 (Piura) · Técnico en Higiene y Seguridad Mat. TEC 02973 (Neuquén)  
Contacto: arcagodoy@gmail.com · [linkedin.com/in/adrian-arca](https://www.linkedin.com/in/adrian-arca/)
