---
title: "Expresiones"
sidebar_label: "Expresiones"
---

## Expresiones

Una expresión puede verse como una combinación de constantes (enteras, de coma flotante y de cadena), funciones (integradas y definidas por el usuario) y operadores que, al evaluarse, producen un único valor.

### Expresiones numéricas

En BASIC-256 hay dos clases de expresiones numéricas: 1) enteras y 2) de coma flotante. Se construyen usando [operadores aritméticos](./arithmeticoperators.md) y funciones con [constantes numéricas](./numericconstants.md) y [variables](./variables.md).

#### Expresiones enteras

Las expresiones enteras son las que devuelven un número entero.

Algunos ejemplos:

| Expresiones enteras |
|---------------------|
| 10                  |
| ABS(-2345)          |
| int(9.987)          |
| 5\*8                |

Los valores enteros positivos también pueden escribirse en binario (base 2), octal (base 8) y hexadecimal (base 16). Los valores binarios van precedidos de 0b (0b1110 = 14), los octales de 0o (0o177 = 127) y los hexadecimales de 0x (0xff = 255).

#### Expresiones de coma flotante

Las expresiones que devuelven un número decimal, aunque termine en .0, se llaman expresiones de coma flotante.

Algunos ejemplos:

| Expresiones de coma flotante |
|------------------------------|
| 3/7                          |
| float(56)                    |
| sin(2\*pi)                   |

Los números de coma flotante muy grandes y muy pequeños también pueden escribirse en notación científica E (añadida en la versión 0.9.9.46). <https://es.wikipedia.org/wiki/Notación_científica>

| Notación científica E |                |
|-----------------------|----------------|
| Notación E            | Número decimal |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |

### Expresiones de cadena

Las expresiones de cadena devuelven texto. Se construyen con los [operadores de cadena](./stringoperators.md) y las funciones que devuelven texto, a partir de [constantes de cadena](./stringconstants.md) y [variables](./variables.md). Consulta [Expresiones de cadena](./stringexpressions.md).

### Expresiones booleanas

Las expresiones booleanas responden a una pregunta de verdadero o falso. Se construyen con los [operadores de comparación](./comparisonoperators.md) y los [operadores lógicos](./logicaloperators.md). No hay un tipo booleano propio: verdadero es el número 1 y falso es el número 0. Consulta [Expresiones booleanas](./booleanexpressions.md).

### Expresiones regulares

Las expresiones regulares son cadenas normales, pero con un formato concreto que se usa para buscar y reemplazar texto.
