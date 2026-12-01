---
title: "Left"
sidebar_label: "Left"
---

## Left (Funzione)

### Formato

**left**( [espressione_stringa](./stringexpressions.md), [espressione_lunghezza](./integerexpressions.md))

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Se la lunghezza è maggiore o uguale a zero, restituisce una parte dell'[espressione_stringa](./stringexpressions.md), a partire dal primo carattere a sinistra e lunga [espressione_lunghezza](./integerexpressions.md) caratteri. Se la lunghezza è minore di zero, toglie [espressione_lunghezza](./integerexpressions.md) caratteri dalla sinistra della stringa.

### Esempio

    print left("Hello", 2)
    print left("Hello", -2)

visualizzerà

    He
    llo

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                   |
|------------|-------------------|
| 0.9.5b | Nuovo in questa versione |
| 1.99.99.53 | Aggiunta la lunghezza \< 0 |
