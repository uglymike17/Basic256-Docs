---
title: "Md5"
sidebar_label: "Md5"
---

## MD5 (Función)

### Formato

**md5** ( [expresión_cadena](./stringexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Devuelve una cadena hexadecimal con el resumen MD5 del argumento [expresión_cadena](./stringexpressions.md). Esta función se deriva del algoritmo de resumen de mensajes MD5 de RSA Data Security, Inc.

### Ejemplo

    print MD5("Something")
    print MD5("something")

mostrará

    73f9977556584a369800e775b48f3dbe
    437b930db84b8079c2dd804a71936b5f

### Véase también

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.6.37 | Nuevo en esta versión  |
