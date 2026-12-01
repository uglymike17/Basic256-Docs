---
title: "Rem"
sidebar_label: "Rem"
---

## Rem (Istruzione)

### Formato

**rem** *commento*\
**\#** *commento*

### Descrizione

Commento di riga. Una riga che inizia con REM (o con la forma breve \#) viene ignorata.

Un commento si può scrivere anche dentro le graffe { } di una [lista](./lists.md) o di una [lista di map](./maplist.md) distribuita su più righe, così da annotare le righe di una tabella mentre vengono scritte.

### Esempio

    grid = {          # i primi sei numeri interi
       # la riga in alto
       {1,2,3},
       # e la riga in basso
       {4,5,6}
    }

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                                                          |
|---------|----------------------------------------------------------|
| 2.1.2 | Si può scrivere un commento dentro le graffe di una lista |
