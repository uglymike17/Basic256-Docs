---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (Funzione)

### Formato

**countx** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce quante volte l'espressione regolare *regex* trova una corrispondenza nella stringa *pagliaio*.

### Esempio

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

visualizzerà

    1
    3

### Note

Per impostazione predefinita le espressioni regolari sono “avide” (greedy). Questo comportamento può essere cambiato con l'istruzione [RegexMinimal](./regexminimal.md).

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.56 | Nuovo in questa versione |
