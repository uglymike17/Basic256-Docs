---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Función)

### Formato

**fromhex** ( [expresión_cadena](./stringexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Esta función devuelve el número entero que representa la cadena hexadecimal (base 16). El sistema hexadecimal representa 16 valores distintos por dígito y usa los símbolos 0-9 y a-f.

### Ejemplo

    print fromhex("10")
    print fromhex("ff")

muestra\

    16
    255

### Véase también

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.45 | Nuevo en esta versión  |
