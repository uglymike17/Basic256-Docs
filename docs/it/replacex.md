---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (Funzione)

### Formato

**replacex** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) , [espressione_stringa](./stringexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce una nuova stringa in cui tutte le sottostringhe di [espressione_stringa_pagliaio](./stringexpressions.md) che corrispondono all'[espressione_regolare](./regularexpressions.md) sono sostituite dall'[espressione_stringa](./stringexpressions.md).

### Esempio

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

visualizzerà

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### Note

Per impostazione predefinita le espressioni regolari sono “avide” (greedy). Questo comportamento può essere cambiato con l'istruzione [RegexMinimal](./regexminimal.md).

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.56 | Nuovo in questa versione |
