---
title: "While"
sidebar_label: "While"
---

## While / End While (Istruzione)

### Formato

**while** [espressione_booleana](./booleanexpressions.md)\
(tab)[istruzione/i](./programsyntax.md)\
**end while**

### Descrizione

Esegue le [istruzioni](./programsyntax.md) all'interno del ciclo while finché l'[espressione_booleana](./booleanexpressions.md) non diventa falsa. While / End While esegue le istruzioni zero o più volte. Il test viene fatto prima di eseguire il codice del ciclo.

### Esempio

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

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
