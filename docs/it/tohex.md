---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (Funzione)

### Formato

ToHex ( [espressione_numerica](./numericexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Questa funzione converte la parte intera del numero passato in una stringa esadecimale (base 16). L'esadecimale rappresenta 16 valori diversi per cifra e usa i simboli 0-9 e a-f.

### Esempio

    For t = 1 to 10
    print ToHex(t)
    next t

dà come risultato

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

### Vedi anche

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.45 | Nuovo in questa versione |
