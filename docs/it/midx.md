---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (Funzione)

### Formato

**midx** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) )\
**midx** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) , [espressione_inizio](./integerexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce la prima sottostringa trovata dall'espressione regolare. Se l'espressione non trova nulla, viene restituita la stringa vuota “”. Puoi anche indicare con [espressione_inizio](./integerexpressions.md) una posizione facoltativa da cui parte la ricerca.

### Nota

Le posizioni nelle stringhe partono da 1.

### Esempio

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

visualizzerà

    Lo
    i

### Note

Per impostazione predefinita le espressioni regolari sono “avide” (greedy). Questo comportamento può essere cambiato con l'istruzione [RegexMinimal](./regexminimal.md).

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                           |
|------------|---------------------------|
| 1.1.2.7 | Nuovo in questa versione |
| 1.99.99.53 | Aggiunta la posizione iniziale \< 0 |
