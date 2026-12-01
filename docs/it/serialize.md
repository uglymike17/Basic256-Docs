---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Funzione)

### Formato

**serialize** ( [variabile\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

L'istruzione serialize crea una stringa che codifica le dimensioni, i tipi e i valori di un array. La funzione [Unserialize](./unserialize.md) prende una stringa “serializzata” e restituisce un array o una lista.

Spesso gli sviluppatori creano una stringa serializzata per poter salvare i valori di un array in un file di dati o in una tabella di database.

#### Formato dell'array serializzato

La stringa che rappresenta i dati dell'array è una serie di valori separati da due punti ‘:’. Il primo valore è il numero di righe e il secondo il numero di colonne. Un array unidimensionale ha una sola riga (1), con la lunghezza nel secondo valore. Seguono gli elementi dell'array. Il primo carattere di ogni valore è un byte indicatore del tipo di dato (‘0’ - non assegnato, ‘1’ - intero, ‘2’ - decimale e ‘3’ - stringa). Seguono i dati veri e propri. Le stringhe sono convertite in esadecimale, così qualunque carattere Unicode o speciale viene memorizzato senza modifiche. Le stringhe restituite contengono SOLO ‘:’, ‘.’, ‘0’-‘9’ e ‘a’-‘f’.

L'array {1,2,3,4,5.555,“six”} verrebbe serializzato come “1:6:11:12:13:14:25.555:3736978” e l'array {{1,2},{3,4}} come “2:2:11:12:13:14”.

### Esempio

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # l'array c è una copia esatta dell'array a

visualizzerà

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                                               |
|------------|-----------------------------------------------|
| 1.99.99.66 | Nuovo in questa versione |
| 1.99.99.72 | Le \[\] diventano obbligatorie per passare una variabile array |
