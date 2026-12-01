---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (Funzione)

### Formato

**zfill** ( [espressione_stringa](./stringexpressions.md), [espressione_lunghezza](./integerexpressions.md))

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce una stringa allineata a destra lunga almeno [espressione_lunghezza](./integerexpressions.md) caratteri, con degli zeri aggiunti a sinistra. Un numero viene prima trasformato in stringa, e una stringa già abbastanza lunga viene restituita così com'è. Il segno meno è trattato come qualunque altro carattere, quindi zfill(-5, 4) è "00-5". Equivale a **rjust** ( [espressione_stringa](./stringexpressions.md), [espressione_lunghezza](./integerexpressions.md), “0”).

### Esempio

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

visualizzerà

    007
    00042
    12345

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|       |                |
|-------|----------------|
| 2.0.0 | Nuovo in questa versione |
