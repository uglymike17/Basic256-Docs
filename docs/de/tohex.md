---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Funktion)

### Format

**ToHex** ( [numerischer_Ausdruck](./numericexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Diese Funktion wandelt den ganzzahligen Teil der übergebenen Zahl in eine hexadezimale Zeichenkette (Basis 16) um. Im Hexadezimalsystem steht jede Stelle für 16 verschiedene Werte; verwendet werden die Zeichen 0–9 und a–f.

### Beispiel

    For t = 1 to 10
    print ToHex(t)
    next t

ergibt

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

### Siehe auch

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.45 | Neu in dieser Version |
