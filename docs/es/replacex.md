---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (Función)

### Formato

**replacex** ( [expresión_cadena_pajar](./stringexpressions.md) , [expresión_regular](./regularexpressions.md) , [expresión_cadena](./stringexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Devuelve una cadena nueva en la que todas las subcadenas de [expresión_cadena_pajar](./stringexpressions.md) que coinciden con la [expresión_regular](./regularexpressions.md) se sustituyen por la [expresión_cadena](./stringexpressions.md).

### Ejemplo

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

mostrará

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### Notas

Por defecto, las expresiones regulares son “codiciosas” (greedy). Este comportamiento puede cambiarse con la instrucción [RegexMinimal](./regexminimal.md).

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.56 | Nuevo en esta versión  |
