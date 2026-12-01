---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (Funzione)

### Formato

variabile = **explodex** ( [espressione_stringa](./stringexpressions.md) , [espressione_regolare](./regularexpressions.md) )

restituisce una [lista](./lists.md) di stringhe, che deve essere assegnata a una [variabile](./variables.md) o usata ovunque si possa usare una lista.

### Descrizione

Divide l'[espressione_stringa](./stringexpressions.md) in sottostringhe in ogni punto in cui l'[espressione_regolare](./regularexpressions.md) trova una corrispondenza. Le sottostringhe vengono memorizzate nell'array indicato nell'istruzione di assegnazione, che viene ridimensionato esattamente per contenerle tutte. A differenza di EXPLODE, EXPLODEX permette di ignorare variazioni specifiche (maiuscole e minuscole, grafia, ecc.); vedi nell'esempio qui sotto ”\[Aa\]\[Nn\]\[Dd\]”.

Se l'espressione regolare contiene gruppi di cattura, tra parentesi, l'array restituito contiene nell'indice 0 l'intera stringa trovata dall'espressione regolare e negli elementi successivi ciascuno dei gruppi catturati.

### Esempio

    # divide con la regex //[,]* //
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # divide con la regex //[Aa][Nn][Dd]//
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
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
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### Note

Per impostazione predefinita le espressioni regolari sono “avide” (greedy). Questo comportamento può essere cambiato con l'istruzione [RegexMinimal](./regexminimal.md).

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.56 | Nuovo in questa versione |
| 1.99.99.9 | Aggiunta la cattura nelle espressioni regolari |
| 1.99.99.55 | explode può ora essere usata ovunque si possa usare una lista |
