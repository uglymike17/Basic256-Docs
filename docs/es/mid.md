---
title: "Mid"
sidebar_label: "Mid"
---

## Mid (Función)

### Formato

**mid**( [expresión_cadena](./stringexpressions.md), [expresión_inicio](./integerexpressions.md), [expresión_longitud](./integerexpressions.md))

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Devuelve una parte de la [expresión_cadena](./stringexpressions.md) indicada, empezando por el *carácter inicial* y tomando [expresión_longitud](./integerexpressions.md) caracteres o hasta el final de la [expresión_cadena](./stringexpressions.md).

### Ejemplo

    print mid("Hello", 2, 3)
    print mid("Hello", 2, 999)

mostrará

    ell
    ello

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                            |
|------------|--------------------------------------------|
| 0.9.5b     | Nuevo en esta versión                      |
| 1.99.99.53 | Se añadió la longitud \< 0                 |
| 1.99.99.53 | Se añadió la posición de inicio \< 0       |
