---
title: "Expresiones de cadena"
sidebar_label: "Expresiones de cadena"
---

## Expresiones de cadena

Una expresión de cadena es una expresión cuyo valor es texto. Se construye con [constantes de cadena](./stringconstants.md), [variables](./variables.md), los [operadores de cadena](./stringoperators.md) y las muchas funciones que devuelven texto.

### Escribir el propio texto

Una constante de cadena puede escribirse entre comillas dobles o entre comillas simples. Una constante no puede contener la comilla con la que empezó ni pasar del final de la línea, así que el otro tipo de comillas es lo que permite que aparezca una comilla dentro del texto:

    print "it's a nice day"
    print 'she said "hello"'

muestra

    it's a nice day
    she said "hello"

### Unir textos

Hay cuatro operadores que construyen cadenas más largas. La tabla completa está en la página [Operadores de cadena](./stringoperators.md); lo que importa al leer una expresión es que tres de ellos hacen dos trabajos distintos:

|  |  |
|----|----|
| Operador | Qué hace |
| ; | Siempre une. Primero convierte los números en texto. |
| \+ | Une cuando uno de los lados es una cadena, suma cuando los dos lados son números. |
| & | Une cuando uno de los lados es una cadena, hace un AND de los bits cuando los dos lados son números. |
| \* | Repite una cadena un número de veces. |

La decisión se toma según el **tipo** de cada valor, no según su aspecto. Una cadena de dígitos sigue siendo una cadena:

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

muestra

    15
    123
    123

La repetición funciona con la cadena a la izquierda y el número de veces a la derecha. Escrito al revés es una multiplicación, y el texto cuenta como cero:

    print "ab" * 3

muestra

    ababab

Un número de repeticiones de cero o menos da una cadena vacía.

### Números convertidos en texto

Cuando un número se une a una cadena, se convierte exactamente como lo haría [String](./string.md), respetando el número de dígitos decimales fijado en las Preferencias (doce por defecto), así que un valor calculado puede no aparecer con todos los dígitos que tiene.

### Cuánto puede medir una cadena

Una cadena puede tener hasta 16777216 caracteres. Una operación que diera una más larga informa de un error y el resultado se corta a esa longitud.

### Comparar textos

Comparar dos cadenas con =, \<\>, \<, \>, \<= o \>= da una respuesta de verdadero o falso y no un texto; las reglas, incluido lo que ocurre cuando se compara una cadena con un número, están en la página [Expresiones booleanas](./booleanexpressions.md).

### Funciones que devuelven texto

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) y [Upper](./upper.md) devuelven todas una cadena. [Instr](./instr.md), [Length](./length.md) y [Asc](./asc.md) reciben cadenas pero devuelven un número.

Algunas funciones de cadena aceptan una [expresión regular](./regularexpressions.md) en lugar de texto normal como lo que hay que buscar.

### Véase también

[Asc](./asc.md), [Expresiones booleanas](./booleanexpressions.md), [Chr](./chr.md), [Expresiones](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Expresiones regulares](./regularexpressions.md), [Right](./right.md), [String](./string.md), [Constantes de cadena](./stringconstants.md), [Operadores de cadena](./stringoperators.md), [Variables](./variables.md)

### Disponibilidad

Existía en BASIC-256 pero nunca se había descrito: esta página estaba vacía. Redactada a partir del código fuente del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
