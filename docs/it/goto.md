---
title: "Goto"
sidebar_label: "Goto"
---

## Goto (Istruzione)

### Formato

goto [etichetta](./labelprogramsyntax.md)

### Descrizione

Salta all'etichetta indicata.

### Esempio

    print "I";
    goto skipit
    print " don't";
    skipit: #
    print " want cookies."

visualizzerà

    I want cookies.

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Note

Dalla versione 0.9.9.2 [Goto](./goto.md), [Gosub](./gosubreturn.md) e le etichette non possono essere usati nelle definizioni di [Function](./function.md) e [Subroutine](./subroutine.md).
