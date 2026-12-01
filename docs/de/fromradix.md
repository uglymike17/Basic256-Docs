---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Funktion)

### Format

**fromradix** ( [Zeichenketten_Ausdruck](./stringexpressions.md), [Zahlenbasis](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Wandelt eine Zeichenkette in einer beliebigen Basis von 2 bis 36 in eine ganze Zahl um.

### Beispiel

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

zeigt\

    65519
    77
    469125

### Siehe auch

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.45 | Neu in dieser Version |
