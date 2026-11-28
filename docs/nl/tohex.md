---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Functie)

**Format**

ToHex ( [numerieke_uitdrukking](./numericexpressions.md) )

geeft [tekst_uitdrukking](./stringexpressions.md) terug

**Description**

Deze functie zet het gehele deel van het getal om naar een hexadecimale string (grondtal 16). Hexadecimaal kent 16 verschillende waarden per cijfer: daarvoor gebruik je de tekens 0-9 en a-f.

**Example**

    For t = 1 to 10
    print ToHex(t)
    next t

Resultaat:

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

### Zie ook

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.45 | Nieuw in deze versie |
