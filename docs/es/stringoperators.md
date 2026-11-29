---
title: "Operadores de cadena"
sidebar_label: "Operadores de cadena"
---

#### Operadores de cadena

Los operadores de cadena hacen una operación llamada concatenación. Concatenar es unir dos o más cadenas para formar una cadena más larga.

| Operadores de cadena |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| ; | Concatenación | a ; b | Siempre concatena (convierte los números en cadenas) |
| \+ | Concatenación | a + b | Añade b al final de a (si a o b, o los dos, no son números; consulta [IsNumeric](./isnumeric.md)). |
| & | Concatenación | a & b | Añade b al final de a (si a o b, o los dos, no son números; consulta [IsNumeric](./isnumeric.md)). |
| \* | Repetición | a \* i | Repite la cadena a un número entero i de veces. Si i \<= 0, se devuelve una cadena vacía. |

### Historial

|         |                                                         |
|---------|---------------------------------------------------------|
| 2.0.0.0 | Se añadió la repetición de cadenas con el operador ‘\*’. |
