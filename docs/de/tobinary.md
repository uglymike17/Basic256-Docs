---
title: "Tobinary"
sidebar_label: "Tobinary"
---

## ToBinary (Funktion)

### Format

**ToBinary** ( [numerischer_Ausdruck](./numericexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Wandelt eine Zahl in eine Zeichenkette mit ihrem Binärwert aus Einsen und Nullen um.

### Beispiel

    For t = 0 to 10
    print ToBinary(t)
    next t

ergibt

    0
    1
    10
    11
    100
    101
    110
    111
    1000
    1001
    1010

### Siehe auch

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.45 | Neu in dieser Version |
