---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (Función)

### Formato

**isnumeric** ( [expresión](./expressions.md) )

devuelve [expresión_booleana](./booleanexpressions.md)

### Descripción

La función IsNumeric devuelve verdadero si la expresión es un entero, un número de coma flotante o una cadena que puede convertirse directamente en un número. Si no, devuelve falso.

Estas cadenas numéricas son válidas: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” y “6.7888E-8”.

Una cadena con espacios alrededor del número, con un separador de miles o con cualquier otro carácter no es numérica: “ 42”, “1,500” y “12abc” devuelven falso. La cadena vacía tampoco es numérica.

### Ejemplo

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

mostrará

    1
    0
    1

### Véase también

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### Historial

|            |                        |
|------------|------------------------|
| 1.99.99.20 | Nuevo en esta versión  |
| 2.3.2      | Una cadena con otro carácter en el lugar donde podría ir el punto decimal, como “1,5” o “1x5”, deja de ser numérica |
