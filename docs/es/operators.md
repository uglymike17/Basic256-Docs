---
title: "Operadores"
sidebar_label: "Operadores"
---

## Operadores

Qué es una operación y qué es un operador…

#### Operadores aritméticos

Los operadores aritméticos son simplemente las operaciones de las matemáticas básicas con números enteros y de coma flotante.

| Operadores aritméticos |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| \+ | Suma | a + b | Suma dos valores numéricos. Si los dos son enteros, el resultado es un entero. Si uno o los dos son números de coma flotante, el resultado es de coma flotante. Si uno o los dos valores son cadenas, el operador más concatena las cadenas. |
| \- | Resta | a - b | Resta dos valores numéricos. Si los dos eran enteros y la operación no desbordó, se devuelve un entero; si no, el resultado es un número de coma flotante. |
| \* | Multiplicación | a \* b | Multiplica los dos números. Si los dos eran enteros y la operación no desbordó, se devuelve un entero; si no, el resultado es un número de coma flotante. |
| / | División | a / b | Devuelve, como número de coma flotante, las veces que b cabe en a. |
| \\ | División entera | a \\ b | Devuelve el número de veces enteras que b cabe en a. |
| % | Módulo | a % b | Devuelve el resto de la división entera de a entre b. |
| mod | Módulo | a mod b | Devuelve el resto de la división entera de a entre b. Forma en palabra de `%`. |

### Historial

|         |                                                         |
|---------|---------------------------------------------------------|
| 2.0.0.0 | Se añadió ‘mod’ como alias de módulo.                   |
| 2.2     | ‘mod’ puede escribirse con cualquier combinación de mayúsculas y minúsculas. |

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

#### Operadores de comparación

Los operadores de comparación comparan dos valores y devuelven un valor [booleano](./booleanconstants.md) (verdadero/falso). Se usan sobre todo en instrucciones como [If](./if.md), [Case](./case.md) y [While](./while.md).

| Operadores de comparación |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| = | Igual | a = b | Devuelve verdadero si los dos valores son iguales |
| \< | Menor que | a \< b |  |
| \> | Mayor que | a \> b |  |
| \<= | Menor o igual que | a \<= b |  |
| \>= | Mayor o igual que | a \>= b |  |
| \<\> | Distinto de | a \<\> b |  |

#### Operadores lógicos

Los operadores lógicos trabajan con valores booleanos (verdadero/falso). Estos valores suelen venir de [constantes booleanas](./booleanconstants.md) y de [operadores de comparación](./comparisonoperators.md).

| Operadores lógicos |                                  |         |             |
|--------------------|----------------------------------|---------|-------------|
| Operador           | Nombre                           | Ejemplo | Comentarios |
| NOT                | Negación lógica                  | NOT a   |             |
| AND                | Conjunción lógica                | a AND b |             |
| OR                 | Disyunción lógica                | a OR b  |             |
| XOR                | Disyunción lógica exclusiva      | a XOR b |             |

##### Not

También llamado negación booleana.

|           |       |
|-----------|-------|
| not true  | false |
| not false | true  |

##### And

También llamado producto booleano.

|                 |       |
|-----------------|-------|
| false and false | false |
| false and true  | false |
| true and false  | false |
| true and true   | true  |

##### Or

También llamado suma booleana.

|                |       |
|----------------|-------|
| false or false | false |
| false or true  | true  |
| true or false  | true  |
| true or true   | true  |

##### Xor

El o exclusivo. “O guardas el pastel XOR te lo comes.”

|                 |       |
|-----------------|-------|
| false xor false | false |
| false xor true  | true  |
| true xor false  | true  |
| true xor true   | false |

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

#### Operadores bit a bit

Los operadores bit a bit solo funcionan con valores enteros largos (desde 1.99.99.19), en el intervalo de −9.223.372.036.854.775.808 a 9.223.372.036.854.775.807. Usar un número fuera de este intervalo produce avisos, errores o resultados inesperados.

| Operadores bit a bit |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| ~ | Negación bit a bit | ~a |  |
| & | Conjunción bit a bit | a & b | Devuelve los bits que están activos a la vez en el entero a y en el entero b. Si uno o los dos valores son cadenas, el operador & las concatena en una sola cadena. |
| \| | Disyunción bit a bit | a \| b | Devuelve los bits del entero a o del entero b. |
| \<\< | Desplazamiento a la izquierda | a \<\< b | Devuelve los bits del entero a desplazados b posiciones a la izquierda. Cada posición duplica el valor. |
| \>\> | Desplazamiento a la derecha | a \>\> b | Devuelve los bits del entero a desplazados b posiciones a la derecha. Cada posición divide el valor por la mitad, y se descartan los bits que salen por el extremo. |

Un número de posiciones negativo desplaza en el sentido contrario, así que `a << -2` da el mismo resultado que `a >> 2`. Desplazar 64 posiciones o más devuelve 0. El desplazamiento no extiende el signo, así que `-8 >> 1` devuelve un número positivo grande en lugar de -4; un desplazamiento a la izquierda puede llevar un bit a la posición del signo y dar un resultado negativo.

#### Operadores vectoriales

Los operadores vectoriales hacen la aritmética de los vectores con [arrays](./arrays.md) normales. Un vector es simplemente un array de números —{x,y} en dos dimensiones, {x,y,z} en tres— y solo tiene que coincidir el número de elementos de los dos lados, no la forma.

| Operadores vectoriales |  |  |  |
|----|----|----|----|
| Operador | Nombre | Ejemplo | Comentarios |
| [dot](./dot.md) | Producto escalar | a dot b | Devuelve un solo número: los dos vectores multiplicados elemento a elemento y sumados. Vale cero exactamente cuando son perpendiculares. |
| [cross](./cross.md) | Producto vectorial | a cross b | Con tres elementos cada uno, devuelve el vector perpendicular a los dos. Con dos elementos cada uno, devuelve el número que indica en qué sentido giran. |
| [norm](./norm.md) | Longitud del vector | norm(v) | Devuelve la longitud del vector. Siempre es un número decimal. |
| [unit](./unit.md) | Vector unitario | unit(v) | Devuelve el mismo vector escalado a longitud uno: una dirección sin la distancia. |

Con números enteros, **dot** y **cross** dan un número entero, igual que **a \* b**. Consulta [Operadores vectoriales](./vectoroperators.md) para verlo con más detalle.

### Historial

|         |                        |
|---------|------------------------|
| 2.2     | Nuevo en esta versión  |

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

#### Enlaces a las páginas separadas

- [Operadores aritméticos](./arithmeticoperators.md)
- [Operadores de cadena](./stringoperators.md)
- [Operadores de comparación](./comparisonoperators.md)
- [Operadores booleanos (lógicos)](./logicaloperators.md)
- [Operadores de variables](./variableoperators.md)
- [Operadores bit a bit](./bitwiseoperators.md)
- [Operadores vectoriales](./vectoroperators.md)
- [Orden de las operaciones](./orderofoperators.md)
