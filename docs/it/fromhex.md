---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (Funzione)

### Formato

**fromhex** ( [espressione_stringa](./stringexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Questa funzione restituisce il numero intero rappresentato dalla stringa esadecimale (base 16). L'esadecimale rappresenta 16 valori diversi per cifra e usa i simboli 0-9 e a-f.

### Esempio

    print fromhex("10")
    print fromhex("ff")

mostra

    16
    255

### Vedi anche

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.45 | Nuovo in questa versione |
