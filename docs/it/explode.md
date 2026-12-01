---
title: "Explode"
sidebar_label: "Explode"
---

## Explode (Funzione)

### Formato

variabile = **explode** ( [espressione_stringa](./stringexpressions.md) , [espressione_delimitatore](./stringexpressions.md) )\
variabile = **explode** ( [espressione_stringa](./stringexpressions.md) , [espressione_delimitatore](./stringexpressions.md) , [espressione_booleana](./booleanexpressions.md) )

restituisce una [lista](./lists.md) di stringhe. Di solito questa funzione si usa per creare un array.

### Descrizione

Divide l'[espressione_stringa](./stringexpressions.md) in sottostringhe in ogni punto in cui compare l'[espressione_delimitatore](./stringexpressions.md).

Puoi anche indicare un valore booleano facoltativo che fa trattare allo stesso modo le lettere maiuscole e minuscole.

### Esempio

    # divide sugli spazi
    a$ = "We all live in a yellow submarine."
    print a$
    w$ = explode(a$," ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # divide su A o a
    a$ = "klj;lkjalkjAlkj;"
    print a$
    w$ = explode(a$,"A",true)
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # divide dei numeri sulle virgole
    a$="1,2,3,77,foo,9.987,6.45"
    print a$
    n = explode(a$,",")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

visualizzerà

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine.
    klj;lkjalkjAlkj;
    w$[0]=klj;lkj
    w$[1]=lkj
    w$[2]=lkj;
    1,2,3,77,foo,9.987,6.45
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=77
    n[4]=foo
    n[5]=9.987
    n[6]=6.45

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.55 | Nuovo in questa versione |
| 1.99.99.55 | explode può ora essere usata ovunque si possa usare una lista |
