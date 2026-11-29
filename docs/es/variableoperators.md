---
title: "Operadores de variables"
sidebar_label: "Operadores de variables"
---

#### Operadores de variables

La mayoría de los operadores trabajan con una o dos expresiones (enteros, números de coma flotante, cadenas y valores booleanos), pero hay unos pocos que trabajan expresamente con variables, arrays y elementos de arrays. Estos operadores cambian directamente el valor guardado en una variable.

| Operadores de variables |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| = | Asignar un número a una variable | a = 9 |  |
|  |  | z = “Hola.” |  |
|  |  | q\$ = 9.9 |  |
| += | Sumar a una variable | a += 7 | Igual que a = a + 7 |
|  | Concatenar a una variable | f += “.” | Igual que f = f + “.” |
| -= | Restar de una variable | a -= 9 | Igual que a = a - 9 |
| \*= | Multiplicar una variable | a \*= 2 | Igual que a = a \* 2 |
| /= | Dividir una variable | a /= 8 | Igual que a = a / 8 |
| &= | And bit a bit en una variable | a &= 12 | Igual que a = a & 12. Si alguno de los valores no es un número, & concatena, así que s\$ &= "x" añade texto a una cadena. |
| ;= | Concatenar a una variable | f\$ ;= 9 | Igual que f\$ = f\$ ; 9. Siempre concatena, convirtiendo los números en cadenas. |
| ++ | Incremento prefijo | ++a | Incrementa (suma uno a) la variable y devuelve el valor después del incremento. (Solo puede aplicarse a variables numéricas o a elementos de arrays.) |
| ++ | Incremento sufijo | a++ | Devuelve el valor de la variable y después la incrementa en uno para la próxima vez que se use. (Solo puede aplicarse a variables numéricas o a elementos de arrays.) |
| – | Decremento prefijo | –a | Decrementa (resta uno a) la variable y devuelve el valor después del decremento. (Solo puede aplicarse a variables numéricas o a elementos de arrays.) |
| – | Decremento sufijo | a– | Devuelve el valor de la variable y después la decrementa en uno para la próxima vez que se use. (Solo puede aplicarse a variables numéricas o a elementos de arrays.) |
| [fill](./fill.md) | Rellenar un array | a fill 99 | Rellena un array (dimensionado antes con [dim](./dim.md)) con un solo valor (puede ser una expresión de cadena o numérica) |
