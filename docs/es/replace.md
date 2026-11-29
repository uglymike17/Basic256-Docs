---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (Función)

### Formato

**replace** ( [expresión_cadena_pajar](./stringexpressions.md) , *expresión_cadena_origen* , *expresión_cadena_destino* )\
**replace** ( [expresión_cadena_pajar](./stringexpressions.md) , *expresión_cadena_origen* , *expresión_cadena_destino* , *sin_distinguir_mayúsculas*)

devuelve *valor_cadena*

### Descripción

Devuelve una cadena nueva en la que todas las apariciones de *cadena_origen* en la cadena *pajar* se sustituyen por *cadena_destino*. También puedes indicar un valor booleano opcional, *sin_distinguir_mayúsculas*, para que la búsqueda trate igual las mayúsculas y las minúsculas.

### Ejemplo

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

mostrará

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.55 | Nuevo en esta versión  |
