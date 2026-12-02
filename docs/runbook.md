---
document_id: JJTI-LANDING-RUNBOOK
version: "1.0.0"
status: PROPOSED
---

# Runbook de verificación y reversión

## Validación de una revisión

1. Registra el SHA que se va a verificar y comprueba `Validate project` y `Secret scan` en [CI](../.github/workflows/ci.yml). Para una reproducción local, sigue el [README](../README.md).
2. Comprueba el inicio, una ficha de servicio y el retorno al formulario desde móvil y escritorio. Verifica también los contactos directos con JavaScript deshabilitado.
3. Con datos sintéticos y autorización del responsable del canal, abre el contacto y verifica por separado que la cuenta comercial puede recibir el mensaje. Registra el resultado sin reproducir el contenido de la consulta ni datos personales.

## Publicación y contingencia

El [Issue #20](https://github.com/JJ-TI/jj-ti-landing/issues/20) registra una vista previa en [GitHub Pages](https://jj-ti.github.io/jj-ti-landing/) desde `gh-pages`. El alojamiento comercial, la recepción de consultas en producción y la prueba de reversión siguen pendientes. Antes de una publicación, el responsable debe registrar el destino, la revisión visible, la revisión anterior conocida como estable y el mecanismo de reversión del proveedor.

Si falla la navegación o el contacto, documenta el síntoma y la revisión. El responsable aplica el mecanismo autorizado de reversión a la revisión estable y repite las comprobaciones de inicio, fichas y contacto. Si el proveedor o su mecanismo de rollback aún está pendiente, conserva la última versión verificada y registra el bloqueo en el issue de publicación.
