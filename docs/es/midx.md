---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Función)

### Formato

**midx** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) )\
**midx** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) , [expresión_inicio](./integerexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Devuelve la primera subcadena que coincide con la expresión regular. Si la expresión no coincide con nada, se devuelve la cadena vacía “”. También puedes indicar en [expresión_inicio](./integerexpressions.md) una posición opcional en la que empieza la búsqueda.

### Nota

Las posiciones dentro de una cadena empiezan en 1.

### Ejemplo

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

mostrará

    Lo
    i

### Notas

Por defecto, las expresiones regulares son “codiciosas” (greedy). Este comportamiento puede cambiarse con la instrucción [RegexMinimal](./regexminimal.md).

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                            |
|------------|--------------------------------------------|
| 1.1.2.7    | Nuevo en esta versión                      |
| 1.99.99.53 | Se añadió la posición de inicio \< 0       |
