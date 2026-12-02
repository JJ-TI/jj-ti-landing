---
document_id: JJTI-LANDING-GATES
version: "1.0.0"
status: PROPOSED
---

# Compuertas de JJ-TI Landing

Estas listas aplican las compuertas de gestión de SEGAF a la landing estática. La evidencia técnica se conserva en el PR y la ratificación corresponde a la autoridad humana indicada por [el estándar SEGAF](https://github.com/JJ-TI/segaf/blob/ad8d675972851b5d317878859dad9fa51576e0cd/standards/global/GATES.md).

| Compuerta | Evidencia que debe revisar la autoridad |
|---|---|
| `PMH-G0` | Aprobación del objetivo y alcance del [brief](product/BRIEF.md), responsable y presupuesto preliminar. |
| `PMH-G1` | Validación del manifiesto contra el esquema fijado, ADR de arquitectura y backlog con los riesgos del contacto externo. |
| `PMH-G2` | Rama e issue vinculados y ejecución de `Validate project` y `Secret scan` en [CI](../.github/workflows/ci.yml). |
| `PMH-G3` | Evidencia de aceptación del recorrido y la accesibilidad. Para publicar, también se requiere la comprobación manual de recepción, hosting y reversión del [runbook](runbook.md). |
| `PMH-G4` | Traspaso al responsable de operación con la revisión publicada, el proceso de reversión verificado y los pendientes registrados. |

La aplicación como checks obligatorios y la protección de `main` requieren confirmación en GitHub. El estado se sigue en el [Issue #47](https://github.com/JJ-TI/jj-ti-landing/issues/47).
