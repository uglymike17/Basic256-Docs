---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (Funzione)

### Formato

**fromradix** ( [espressione_stringa](./stringexpressions.md), [base_numerica](./integerexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Converte una stringa in una base qualsiasi da 2 a 36 in un valore intero.

### Esempio

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

mostra

    65519
    77
    469125

### Vedi anche

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.45 | Nuovo in questa versione |
