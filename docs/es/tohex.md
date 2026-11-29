---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Función)

**Formato**

ToHex ( [expresión_numérica](./numericexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

**Descripción**

Esta función convierte la parte entera del número recibido en una cadena hexadecimal (base 16). El sistema hexadecimal representa 16 valores distintos por dígito y usa los símbolos 0-9 y a-f.

**Ejemplo**

    For t = 1 to 10
    print ToHex(t)
    next t

da como resultado

    1
    2
    3
    4
    5
    6
    7
    8
    9
    a

### Véase también

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.45 | Nuevo en esta versión  |
