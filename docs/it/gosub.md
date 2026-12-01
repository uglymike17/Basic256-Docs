---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Istruzione)

### Formato

**gosub** [etichetta](./labelprogramsyntax.md)\
\
etichetta:\
[istruzione/i](./programsyntax.md)\
**return**

### Descrizione

Salta all'etichetta indicata. Quando incontra un'istruzione [Return](./return.md), il programma continua alla riga dopo il Gosub. Un gosub può chiamare altri gosub, ma tutte le variabili sono condivise.

### Esempio

    a$ = "Hello"
    gosub double
    print a$
    b = 3
    gosub triple
    print b
    end

    double:
    a$ = a$ + a$
    return

    triple:
    b = b * 3
    return

visualizzerà

    HelloHello
    9

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Note

Dalla versione 0.9.9.2 [Goto](./goto.md), [Gosub](./gosub.md) e le etichette non possono essere usati nelle definizioni di [Function](./function.md) e [Subroutine](./subroutine.md).
