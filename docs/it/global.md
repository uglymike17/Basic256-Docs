---
title: "Global"
sidebar_label: "Global"
---

## Global (Istruzione)

### Formato

**global** [lista_variabili_globali](./variables.md)\

### Descrizione

Global definisce un elenco di una o più variabili (separate da virgole) che saranno accessibili e modificabili dentro le [Subroutine](./subroutine.md) e le [Function](./function.md). Possono essere variabili semplici o variabili array.

Le variabili globali possono essere definite solo fuori da qualunque blocco di istruzioni e vanno definite PRIMA di chiamare una [Function](./function.md) o una [Subroutine](./subroutine.md).

### Esempio

    global a, name$
    dim a(10)
    dim name$(10)
    a = {1,4,6,8,45,34,76,98,43,12}
    name$ = {"Bob","Sue","Sam","Jim","Luis","Guido","Steve","Angela","Joe","Paul"}
    t = 99
    call printnames()
    print t + " was unchanged - not global"
    end

    subroutine printnames()
      for t = 0 to name$[?] -1
        print a[t] + " " + name$[t]
      next t
    end subroutine

mostra

    1 Bob
    4 Sue
    6 Sam
    8 Jim
    45 Luis
    34 Guido
    76 Steve
    98 Angela
    43 Joe
    12 Paul
    99 was unchanged - not global

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Nuovo nella versione

0.9.9.1
