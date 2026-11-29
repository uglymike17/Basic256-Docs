---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (Función)

### Formato

**countx** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve cuántas veces aparece la expresión regular *regex* en la cadena *pajar*.

### Ejemplo

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

mostrará

    1
    3

### Notas

Por defecto, las expresiones regulares son “codiciosas” (greedy). Este comportamiento puede cambiarse con la instrucción [RegexMinimal](./regexminimal.md).

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.56 | Nuevo en esta versión  |
