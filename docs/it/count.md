---
title: "Count"
sidebar_label: "Count"
---

## Count (Funzione)

### Formato

**count** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_stringa_ago](./stringexpressions.md) )\
**count** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_stringa_ago](./stringexpressions.md) , [espressione_booleana](./booleanexpressions.md))

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce quante volte la stringa *ago* compare nella stringa *pagliaio*. Puoi anche indicare un terzo valore facoltativo, un booleano che fa trattare allo stesso modo le lettere maiuscole e minuscole.

### Esempio

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

visualizzerà

    1
    3

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.55 | Nuovo in questa versione |
