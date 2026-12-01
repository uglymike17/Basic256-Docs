---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (Funzione)

### Formato

**replace** ( [espressione_stringa_pagliaio](./stringexpressions.md) , *espressione_da* , *espressione_a* )\
**replace** ( [espressione_stringa_pagliaio](./stringexpressions.md) , *espressione_da* , *espressione_a* , *ignora_maiuscole*)

restituisce una *stringa*

### Descrizione

Restituisce una nuova stringa in cui tutte le occorrenze di *da* nella stringa *pagliaio* sono sostituite da *a*. Puoi anche indicare un valore booleano facoltativo *ignora_maiuscole* che fa trattare allo stesso modo le lettere maiuscole e minuscole.

### Esempio

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

visualizzerà

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.55 | Nuovo in questa versione |
