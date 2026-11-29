---
title: "Right"
sidebar_label: "Right"
---

## Right (Función)

### Formato

**right**( [expresión_cadena](./stringexpressions.md), [expresión_longitud](./integerexpressions.md))

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Si la longitud es mayor o igual que cero, devuelve una parte de la [expresión_cadena](./stringexpressions.md) indicada, empezando por el primer carácter de la derecha y tomando [expresión_longitud](./integerexpressions.md) caracteres. Si la longitud es menor que cero, quita [expresión_longitud](./integerexpressions.md) caracteres por la derecha de la cadena.

### Ejemplo

    print right("Hello", 2)
    print right("Hello", -2)

mostrará

    lo
    Hel

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|            |                                  |
|------------|----------------------------------|
| 0.9.5b     | Nuevo en esta versión            |
| 1.99.99.53 | Se añadió la longitud \< 0       |
