---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (Función)

### Formato

**implode** ( [variable\[](./arrays.md)\] )\
**implode** ( [variable\[](./arrays.md)\] , [expresión_delimitador](./stringexpressions.md) )\
**implode** ( [variable\[](./arrays.md)\] , [expresión_delimitador_de_filas](./stringexpressions.md), [expresión_delimitador_de_columnas](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [expresión_delimitador](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [expresión_delimitador_de_filas](./stringexpressions.md), [expresión_delimitador_de_columnas](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [expresión_delimitador](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [expresión_delimitador_de_filas](./stringexpressions.md), [expresión_delimitador_de_columnas](./stringexpressions.md) )\
devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Une los elementos de un array en una cadena, poniendo opcionalmente la [expresión_delimitador](./stringexpressions.md) entre los elementos. Es, en la práctica, lo contrario de la función [Explode](./explode.md).

### Ejemplo

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

mostrará

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                                              |
|------------|--------------------------------------------------------------|
| 0.9.6.57   | Nuevo en esta versión                                        |
| 1.99.99.55 | se añadieron los delimitadores por dimensión y las listas    |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array    |
