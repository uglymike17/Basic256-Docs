---
title: "For"
sidebar_label: "For"
---

## For / Next (Istruzione)

### Formato

**for** [variabile](./variables.md) = [espressione_inizio](./numericexpressions.md) **to** [espressione_fine](./numericexpressions.md) \[ **step** [espressione_passo](./numericexpressions.md) \]\
(tab)[istruzione/i](./programsyntax.md)\
**next** [variabile](./variables.md)

### Descrizione

I comandi FOR e NEXT si usano insieme per eseguire un comando o un gruppo di comandi un certo numero di volte. Quando il comando FOR viene incontrato per la prima volta, la variabile riceve il valore di [espressione_inizio](./numericexpressions.md).\
Dopo ogni comando NEXT la variabile viene aumentata di 1 (il valore predefinito), o di [espressione_passo](./numericexpressions.md) se si usa lo STEP facoltativo, finché la variabile non supera [espressione_fine](./numericexpressions.md) per passi positivi, o non scende sotto [espressione_fine](./numericexpressions.md) per passi negativi.

### Esempio

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

mostra

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                                            |
|---------|--------------------------------------------|
| 2.0.0.0 | La variabile nell’istruzione Next è ora facoltativa |
