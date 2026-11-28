---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Functie)

### Formaat

**fromhex** ( [tekst_uitdrukking](./stringexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Deze functie geeft het gehele getal terug dat door de hexadecimale string (grondtal 16) wordt voorgesteld. Hexadecimaal kent 16 verschillende waarden per cijfer: daarvoor gebruik je de tekens 0-9 en a-f.

### Voorbeeld

    print fromhex("10")
    print fromhex("ff")

toont\

    16
    255

### Zie ook

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.45 | Nieuw in deze versie |
