---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Función)

### Formato

**zfill** ( [expresión_cadena](./stringexpressions.md), [expresión_longitud](./integerexpressions.md))

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Devuelve una cadena alineada a la derecha de al menos [expresión_longitud](./integerexpressions.md) caracteres, con ceros añadidos por la izquierda. Un número se convierte primero en cadena, y una cadena que ya es lo bastante larga se devuelve tal cual. El signo menos se trata como cualquier otro carácter, así que zfill(-5, 4) es "00-5". Equivale a **rjust** ( [expresión_cadena](./stringexpressions.md), [expresión_longitud](./integerexpressions.md), “0”).

### Ejemplo

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

mostrará

    007
    00042
    12345

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|       |                        |
|-------|------------------------|
| 2.0.0 | Nuevo en esta versión  |
