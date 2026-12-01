---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (Funzione)

### Formato

**instr** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_stringa_ago](./stringexpressions.md) )\
**instr** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_stringa_ago](./stringexpressions.md) , [espressione_inizio](./integerexpressions.md) )\
**instr** ( [espressione_stringa_pagliaio](./stringexpressions.md) , [espressione_stringa_ago](./stringexpressions.md) , [espressione_inizio](./integerexpressions.md) , [espressione_booleana](./booleanexpressions.md))

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Controlla se la stringa [espressione_stringa_ago](./stringexpressions.md) è contenuta nella stringa [espressione_stringa_pagliaio](./stringexpressions.md). Se lo è, la funzione restituisce la posizione del primo carattere del primo punto in cui compare [espressione_stringa_ago](./stringexpressions.md). Altrimenti restituisce 0.

Puoi indicare facoltativamente con [espressione_inizio](./integerexpressions.md) la posizione da cui parte la ricerca. Se l'inizio è 1 o più, la ricerca parte da quel carattere contando dall'inizio. Se l'inizio è \< 0, la ricerca parte dall'n-esimo carattere contando dalla fine. La ricerca va SEMPRE in avanti.

Una [espressione_booleana](./booleanexpressions.md) facoltativa fa trattare allo stesso modo le lettere maiuscole e minuscole.

### Nota

Le posizioni nelle stringhe partono da 1.

### Esempio

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

visualizzerà

    4
    8

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                           |
|------------|---------------------------|
| 0.9.6.55 | Nuovo in questa versione |
| 1.99.99.53 | Aggiunta la posizione iniziale \< 0 |
