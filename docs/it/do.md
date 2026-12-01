---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Istruzione)

### Formato

**do**\
(tab)[istruzione/i](./programsyntax.md)\
**until** [espressione_booleana](./booleanexpressions.md)

### Descrizione

Esegue le [istruzioni](./programsyntax.md) all'interno del ciclo do finché l'[espressione_booleana](./booleanexpressions.md) diventa vera. Do / Until esegue le istruzioni una o più volte. Il test viene fatto dopo ogni esecuzione del codice del ciclo.

### Esempio

    t = 1
    do
      print t
      t = t + 1
    until t > 5

visualizzerà

    1
    2
    3
    4
    5

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|        |                |
|--------|----------------|
| 0.9.4g | Nuovo in questa versione |
