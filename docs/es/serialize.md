---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Función)

### Formato

**serialize** ( [variable\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

La función serialize crea una cadena que codifica las dimensiones, los tipos y los valores de un array. La función [Unserialize](./unserialize.md) toma una cadena “serializada” y devuelve un array o una lista.

A menudo se crea una cadena serializada para poder guardar los valores de un array en un archivo de datos o en una tabla de una base de datos.

#### Formato del array serializado

La cadena que representa los datos del array es una serie de valores separados por dos puntos ‘:’. El primer valor es el número de filas y el segundo el número de columnas. Un array de una dimensión tiene una sola fila (1), con la longitud en el segundo valor. Después vienen los elementos del array. El primer carácter de cada valor es un byte marcador que indica el tipo de dato (‘0’-sin asignar, ‘1’-entero, ‘2’-coma flotante y ‘3’-cadena). A continuación van los datos del array. Las cadenas se convierten a hexadecimal para que cualquier carácter Unicode o especial se guarde sin cambios. Las cadenas devueltas SOLO contienen ‘:’, ‘.’, ‘0’-‘9’ y ‘a’-‘f’.

El array {1,2,3,4,5.555,“six”} se serializa como “1:6:11:12:13:14:25.555:3736978” y el array {{1,2},{3,4}} como “2:2:11:12:13:14”.

### Ejemplo

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # el array c es una copia exacta del array a

mostrará

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                                           |
|------------|-----------------------------------------------------------|
| 1.99.99.66 | Nuevo en esta versión                                     |
| 1.99.99.72 | se añadió el \[\] obligatorio al pasar una variable array |
