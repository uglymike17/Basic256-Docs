---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Functie)

### Formaat

**fromradix** ( [tekst_uitdrukking](./stringexpressions.md), [grondtal](./integerexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Zet een string in een willekeurig grondtal van 2 tot 36 om naar een geheel getal.

### Voorbeeld

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

toont\

    65519
    77
    469125

### Zie ook

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.45 | Nieuw in deze versie |
