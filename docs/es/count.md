---
title: "Count"
sidebar_label: "Count"
---

## Count (Función)

### Formato

**count** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_cadena_aguja](./stringexpressions.md) )\
**count** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_cadena_aguja](./stringexpressions.md) , [expresión_booleana](./booleanexpressions.md))

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve cuántas veces aparece la cadena *aguja* en la cadena *pajar*. Puedes indicar también un tercer valor opcional, un booleano, para que la búsqueda trate igual las mayúsculas y las minúsculas.

### Ejemplo

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

mostrará

    1
    3

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.55 | Nuevo en esta versión  |
