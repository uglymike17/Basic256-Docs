---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Funktion)

### Format

**fromhex** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Diese Funktion gibt die ganze Zahl zurück, die durch die hexadezimale Zeichenkette (Basis 16) dargestellt wird. Im Hexadezimalsystem steht jede Stelle für 16 verschiedene Werte; verwendet werden die Zeichen 0–9 und a–f.

### Beispiel

    print fromhex("10")
    print fromhex("ff")

zeigt\

    16
    255

### Siehe auch

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.45 | Neu in dieser Version |
