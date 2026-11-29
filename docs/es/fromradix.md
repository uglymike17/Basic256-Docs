---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Función)

### Formato

**fromradix** ( [expresión_cadena](./stringexpressions.md), [base_numérica](./integerexpressions.md) )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Convierte en un valor entero una cadena escrita en cualquier base de 2 a 36.

### Ejemplo

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

muestra\

    65519
    77
    469125

### Véase también

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Historial

|          |                        |
|----------|------------------------|
| 0.9.9.45 | Nuevo en esta versión  |
