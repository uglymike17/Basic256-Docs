---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (Funzione)

### Formato

**implode** ( [variabile\[](./arrays.md)\] )\
**implode** ( [variabile\[](./arrays.md)\] , [espressione_delimitatore](./stringexpressions.md) )\
**implode** ( [variabile\[](./arrays.md)\] , [delimitatore_righe](./stringexpressions.md), [delimitatore_colonne](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [espressione_delimitatore](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [delimitatore_righe](./stringexpressions.md), [delimitatore_colonne](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [espressione_delimitatore](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [delimitatore_righe](./stringexpressions.md), [delimitatore_colonne](./stringexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Unisce gli elementi di un array in una stringa, mettendo facoltativamente l'[espressione_delimitatore](./stringexpressions.md) tra gli elementi. È l'operazione opposta della funzione [Explode](./explode.md).

### Esempio

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

visualizzerà

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                                                   |
|------------|---------------------------------------------------|
| 0.9.6.57 | Nuovo in questa versione |
| 1.99.99.55 | Aggiunti i delimitatori delle dimensioni e il supporto per le liste |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
