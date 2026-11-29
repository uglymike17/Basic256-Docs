---
title: "Orden de las operaciones"
sidebar_label: "Orden de las operaciones"
---

#### Orden de las operaciones

Los operadores se evalúan según un conjunto estricto de reglas. Estas reglas se llaman el “orden de las operaciones”.

| Orden de las operaciones |  |  |
|----|----|----|
| Nivel | Operadores | Categoría/descripción |
| 1 | ( ) | Agrupación |
| 2 | ^ | Potencia |
| 3 | \- ~ | Menos unario y negación bit a bit (NOT) |
| 4 | \* / \\ % mod | Multiplicación, división, división entera y resto (mod) |
| 5 | \+ - | Suma/concatenación y resta |
| 6 | \<\< \>\> | Desplazamiento bit a bit a la izquierda y a la derecha |
| 7 | & \| | And bit a bit y Or bit a bit |
| 8 | cross | Producto vectorial |
| 9 | dot | Producto escalar |
| 10 | \< \<= \> \>= = \<\> | Comparación (numérica y de cadenas) |
| 11 | NOT | Not |
| 12 | AND | And lógico |
| 13 | OR XOR | Or lógico y Or exclusivo lógico |
| 14 | ; | Concatenación |

El operador de concatenación `;` tiene menos prioridad que todos los demás operadores, así que `a ; b or c` se evalúa como `a ; (b or c)`. Usa paréntesis cuando quieras decir `(a ; b) or c`.
