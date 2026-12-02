---
document_id: JJTI-LANDING-BRIEF
version: "1.0.0"
status: PROPOSED
---

# Brief de JJ-TI Landing

## Objetivo

Presentar los servicios de JJ-TI y facilitar que una empresa prepare una consulta de diagnóstico o contacte directamente por WhatsApp o correo. El alcance es el sitio estático descrito en el [README](../../README.md).

## Flujo y aceptación

- Las fichas de servicio explican la oferta y llevan al formulario con el servicio preseleccionado cuando el identificador es conocido. La persona puede cambiar la selección.
- El formulario valida localmente los campos y las necesidades seleccionadas. Una solicitud válida habilita un enlace que prepara el mensaje de WhatsApp. La persona decide abrirlo, revisar el texto y enviarlo.
- Editar o reiniciar el formulario descarta el enlace anterior. Los contactos directos siguen disponibles si falla JavaScript.
- Los datos personales se procesan en memoria del navegador y se incorporan al enlace preparado. Al abrirlo, el destino recibe la URL. El sitio carece de backend y el código del sitio solo persiste la preferencia visual de tema.
- La navegación, el formulario y los contactos se verifican con pruebas locales y de navegador. La recepción de consultas y la operación en el hosting requieren evidencia independiente.

## Evidencia y decisiones pendientes

| Capacidad | Estado y evidencia |
|---|---|
| Fichas, navegación y preparación del contacto | `IMPLEMENTED`. El código y las fichas están versionados. |
| Flujos de navegador y accesibilidad automatizada | `TESTED` por CI según el alcance de [las pruebas de accesibilidad](../accessibility.md). |
| Recepción efectiva y operación productiva | `ENABLED` pendiente de confirmar por el responsable. Ver [recepción de consultas](https://github.com/JJ-TI/jj-ti-landing/issues/15) y [publicación y rollback](https://github.com/JJ-TI/jj-ti-landing/issues/20). |
| Clasificación y meta arquitectónica | `PROPOSED`. La revisión se documenta en el [Issue #14](https://github.com/JJ-TI/jj-ti-landing/issues/14). |

Los compromisos comerciales y cualquier incorporación de backend, almacenamiento de consultas o proveedores de formularios requieren revisión del responsable antes de su activación.
