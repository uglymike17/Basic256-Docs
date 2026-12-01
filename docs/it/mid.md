---
title: "Mid"
sidebar_label: "Mid"
---

## Mid (Funzione)

### Formato

**mid**( [espressione_stringa](./stringexpressions.md), [espressione_inizio](./integerexpressions.md), [espressione_lunghezza](./integerexpressions.md))

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce una parte dell'[espressione_stringa](./stringexpressions.md), a partire dal *carattere iniziale* e lunga [espressione_lunghezza](./integerexpressions.md) caratteri o fino alla fine dell'[espressione_stringa](./stringexpressions.md).

### Esempio

    print mid("Hello", 2, 3)
    print mid("Hello", 2, 999)

visualizzerà

    ell
    ello

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                           |
|------------|---------------------------|
| 0.9.5b | Nuovo in questa versione |
| 1.99.99.53 | Aggiunta la lunghezza \< 0 |
| 1.99.99.53 | Aggiunta la posizione iniziale \< 0 |
