---
title: "Expresiones booleanas"
sidebar_label: "Expresiones booleanas"
---

## Expresiones booleanas

Una expresión booleana es una expresión que responde a una pregunta de verdadero o falso.

BASIC-256 no tiene un tipo booleano propio. Verdadero es el número entero **1** y falso es el número entero **0** (consulta [Constantes booleanas](./booleanconstants.md)), así que una expresión booleana es una expresión entera cuyo valor resulta ser uno de esos dos. Por eso la respuesta puede guardarse en una variable, mostrarse o incluso sumarse.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

muestra

    1
    0
    2

Las expresiones booleanas se construyen con [operadores de comparación](./comparisonoperators.md), [operadores lógicos](./logicaloperators.md), las constantes **true** y **false**, y cualquier función que responda a una pregunta de verdadero o falso, como [Exists](./exists.md) o [IsNumeric](./isnumeric.md).

### Cuándo un valor cuenta como verdadero

En cualquier lugar donde se espera un valor verdadero o falso —en un [If](./if.md), un [While](./while.md) o un [Until](./do.md), o a cualquier lado de NOT, AND, OR y XOR— puede usarse cualquier valor. Se juzga así:

|  |  |
|----|----|
| Valor | Cuenta como |
| Un número entero | Verdadero cuando no es cero. |
| Un número decimal | Verdadero cuando se diferencia de cero en más de 0.00000001. Un número más pequeño, como 0.000000001, cuenta como **falso**. |
| Una cadena | Verdadero cuando no está vacía. Toda cadena no vacía es verdadera, incluidas “0” y “false”. |
| Una variable a la que nunca se ha asignado nada | Falso. |
| Un array o un map | No está permitido. El programa se detiene con “Unable to convert to a Boolean”. |

### Cómo se comparan dos valores

Lo que compara realmente una comparación depende de los tipos de los dos valores:

|  |  |
|----|----|
| Los dos valores | Se comparan |
| Dos números enteros | Exactamente. |
| Dos cadenas | Carácter a carácter, usando los códigos de los caracteres. La comparación distingue mayúsculas de minúsculas y “Z” va antes que “a”. |
| Cualquier otra cosa | Como números decimales, y cuentan como iguales cuando se diferencian en no más de 0.00000001. |

La última fila cubre también una cadena comparada con un número: primero la cadena se convierte en número, y una cadena que no es un número cuenta como 0 e informa “Unable to convert to a number”.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

muestra

    1
    1
    1
    1

La última línea no es lo que dan la mayoría de los lenguajes de programación. 0.1 + 0.2 no es exactamente 0.3 en aritmética binaria, pero la diferencia es mucho menor que 0.00000001, así que BASIC-256 considera iguales los dos valores.

### Siempre se evalúan los dos lados

AND y OR no se detienen antes de tiempo. Los dos lados se calculan antes de aplicar el operador, aunque el lado izquierdo ya haya decidido la respuesta. Por eso, una llamada a una función a la derecha de un AND siempre se ejecuta.

### No es lo mismo que los operadores de bits

NOT, AND, OR y XOR trabajan con la verdad de un valor entero. Los [operadores bit a bit](./bitwiseoperators.md) trabajan con los bits individuales de un número. No son intercambiables:

    print 6 and 3
    print 6 & 3

muestra

    1
    2

Seis y tres son distintos de cero, así que los dos son verdaderos y “6 and 3” es verdadero. Los bits de seis (110) y de tres (011) solo tienen un bit en común, así que “6 & 3” vale dos.

### Véase también

[Operadores bit a bit](./bitwiseoperators.md), [Constantes booleanas](./booleanconstants.md), [Case](./case.md), [Operadores de comparación](./comparisonoperators.md), [Do / Until](./do.md), [Expresiones](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Operadores lógicos](./logicaloperators.md), [Expresiones de cadena](./stringexpressions.md), [Variables](./variables.md), [While](./while.md)

### Disponibilidad

Existía en BASIC-256 pero nunca se había descrito: esta página estaba vacía. Redactada a partir del código fuente del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
