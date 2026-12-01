---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Istruzione)

### Formato

**for each** [variabile](./variables.md) **in** [array](./arrays.md)\
(tab)[istruzione/i](./programsyntax.md)\
**next** [variabile](./variables.md)

**for each** [chiave](./variables.md) **in** [map](./maps.md)\
(tab)[istruzione/i](./programsyntax.md)\
**next** [variabile](./variables.md)

**for each** [chiave](./variables.md) **-\>** [valore](./variables.md) **in** [map](./maps.md)\
(tab)[istruzione/i](./programsyntax.md)\
**next** [variabile](./variables.md)

### Descrizione

I comandi FOREACH e NEXT servono a scorrere gli elementi di una lista, di un array o di una map. Ogni elemento viene restituito nella variabile.

Se l'array è bidimensionale, viene percorso lungo le colonne della prima riga, poi della seconda riga…

### Esempio

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

mostra

    1
    2
    3
    4
    a
    b
    c

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.0 | Nuovo in questa versione |
