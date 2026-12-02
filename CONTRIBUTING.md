---
document_id: JJTI-LANDING-CONTRIBUTING
version: "1.0.0"
status: PROPOSED
---

# Contribuir a JJ-TI Landing

1. Vincula el cambio con un issue de Landing y trabaja en una rama desde `main`. Para trabajo asistido por IA, usa `ai/<agente>/<issue>-<descripcion>`.
2. Si cambias una ficha de servicio, edita `content/services.json` y regenera las páginas con `python3 scripts/generate_services.py`. Revisa el [brief](docs/product/BRIEF.md) y la [guía de accesibilidad](docs/accessibility.md) antes de cambiar el recorrido de contacto.
3. Instala las herramientas según el [README](README.md). Ejecuta `npm run check`, `html5validator index.html servicios/*.html` en el entorno Python preparado y `npm run scan:secrets`. Usa datos sintéticos y mantén los informes locales fuera de Git.
4. Abre un PR con el issue, la asistencia de IA utilizada y la evidencia de las pruebas. Un revisor humano decide la aprobación y el merge conforme a DEC-010 / AGF-002. Si cambia el proceso de publicación o soporte, actualiza el [runbook](docs/runbook.md).
