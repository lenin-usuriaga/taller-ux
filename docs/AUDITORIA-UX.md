# Auditoría UX - App de notas

Aplicación auditada: app-notas (carpeta `app-notas/`).
Página publicada: https://lenin-usuriaga.github.io/taller-ux/app-notas/

## Resultado de Lighthouse (Accesibilidad)

| Antes | Después |
|---|---|
| **78** | **XX** |
| ![Lighthouse antes](img/antes.png) | ![Lighthouse después](img/lighthouse-despues.png) |

## Auditoría con las cinco heurísticas de Nielsen

| Heurística | Problema en la pantalla original | Solución aplicada |
|---|---|---|
| Visibilidad del estado | Al agregar o eliminar una nota no aparecía ningún mensaje; no se sabía si la acción funcionó. | Mensaje visible tras cada acción («Nota agregada.», «Nota eliminada.», «Nota restaurada.») con `role="status"`. |
| Coincidencia con el mundo real | El botón decía «+» y el borrado era una «x» roja sin explicación. | Botones con texto claro: «Agregar nota» y «Eliminar». |
| Control y libertad | La «x» borraba la nota al instante y no se podía deshacer. | Confirmación antes de eliminar y enlace «Deshacer» para recuperar la nota. |
| Prevención de errores | Se podían agregar notas vacías. | El botón «Agregar nota» está deshabilitado mientras el campo esté vacío: el error se previene, no se reporta después. |
| Reconocer, no recordar | El campo solo tenía placeholder «nota», que desaparece al escribir. | `<label>` visible «Escribe una nota» asociado al campo con `for` e `id`. |

## Leyes de usabilidad aplicadas

| Ley | Cambio realizado | Justificación |
|---|---|---|
| Fitts | Botón «Agregar nota» de ancho completo y 44 px de alto; «Eliminar» separado 24 px del texto de la nota. | Un objetivo grande se acierta más rápido y la separación evita borrar por error. |
| Hick | Cada nota ofrece una sola acción (Eliminar) y el formulario un solo botón principal. | Menos opciones simultáneas reducen el tiempo de decisión. |
| Miller | Pantalla dividida en dos bloques cortos: formulario y lista de notas. | Bloques pequeños no saturan la memoria de trabajo. |

## Principios visuales

| Principio | Antes | Después |
|---|---|---|
| Jerarquía | `h3` de 13 px, igual de pequeño que el texto. | Un solo `h1` de 28 px; botón principal relleno y secundario solo con borde. |
| Color | Gris #bbbbbb sobre blanco (contraste menor a 2:1). | Variables en `:root`; texto #1f2933 (más de 14:1). |
| Tipografía | Times New Roman de 10 a 13 px. | Arial de 16 px con `line-height: 1.5`. |
| Espaciado | Sin márgenes consistentes. | Múltiplos de 8 (8, 16, 24, 32). |

## Accesibilidad

- `label` en el campo de texto.
- Foco visible: `:focus-visible` con borde naranja de 3 px (antes `outline: none`).
- Contraste mínimo de 4.5:1 en todos los textos.
- Botones y campos de al menos 44 px de alto.
- Esta pantalla no tiene imágenes; si se agregan, deben llevar `alt`.
- Uso completo con teclado: Tab, Enter y Espacio.