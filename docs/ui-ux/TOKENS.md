---
document_id: JJTI-LANDING-UIX-TOKENS
version: "1.0.0"
status: PROPOSED
---

# Tokens visuales de JJ-TI Landing

[variables.css](../../css/variables.css) contiene los valores base. [theme.css](../../css/theme.css) aplica las variantes semánticas cuando la raíz tiene `data-theme="dark"`. Los componentes consumen los valores con `var(--nombre)`.

| Grupo | Tokens y uso |
|---|---|
| Marca | `--color-primary`, `--color-secondary`, `--color-accent` para identidad y acentos. Para texto sobre superficies, usa los tokens de texto definidos para cada tema. |
| Superficie y texto | `--color-background`, `--color-surface`, `--color-text`, `--color-text-secondary` para fondo, tarjetas y jerarquía de lectura. |
| Estados | `--color-focus`, `--color-border`, `--color-success`, `--color-error` para foco visible, límites y respuesta a acciones. Incluye texto u otra señal además del color para comunicar estados. |
| Tipografía | `--font-family` prioriza Inter y define fuentes del sistema como respaldo. |
| Espaciado y geometría | `--space-1` a `--space-11`, `--radius-sm` a `--radius-xl`, `--header-height` y `--container-width`. |
| Profundidad y movimiento | `--shadow-card`, `--transition-fast` y `--transition-normal`. Conserva el comportamiento de movimiento reducido al introducir transiciones. |

Al cambiar un valor, verifica sus usos en claro y oscuro, el foco visible y los estados del formulario. Ejecuta `npm run lint` y `npm run test:accessibility` y deja la revisión manual pendiente cuando aplique, según la [guía de accesibilidad](../accessibility.md).

Este contrato documenta variables CSS utilizadas por el sitio. La exportación en formato DTCG y el chequeo automático específico de tokens permanecen pendientes.
