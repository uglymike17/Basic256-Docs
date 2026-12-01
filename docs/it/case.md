---
title: "Case"
sidebar_label: "Case"
---

## Begin Case / Case / End Case (Istruzione)

### Formato

**begin case**\
(tab)**case** [espressione_booleana](./booleanexpressions.md)\
(tab)(tab)[istruzione/i](./programsyntax.md)\
(tab)**case** [espressione_booleana](./booleanexpressions.md)\
(tab)(tab)[istruzione/i](./programsyntax.md)\
(tab)**else**\
(tab)(tab)[istruzione/i](./programsyntax.md)\
**end case**

### Descrizione

La struttura **case** permette al programmatore di verificare più condizioni. Viene eseguita solo la prima condizione vera; tutte le altre vengono saltate. Se c'è un **else** facoltativo come ultima condizione, questo viene eseguito quando nessun'altra condizione è soddisfatta.

### Esempio

    for t = 1 to 10
       begin case
          case t < 3
             print t + " is less than 3"
          case t < 7
             print t + " is less than 7 but 3 or larger"
          else
             print t +  " is 7 or larger"
       end case
    next t

mostra:

    1 is less than 3
    2 is less than 3
    3 is less than 7 but 3 or larger
    4 is less than 7 but 3 or larger
    5 is less than 7 but 3 or larger
    6 is less than 7 but 3 or larger
    7 is 7 or larger
    8 is 7 or larger
    9 is 7 or larger
    10 is 7 or larger

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                |
|---------|----------------|
| 1.0.0.9 | Nuovo in questa versione |
