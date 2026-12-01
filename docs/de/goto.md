---
title: "Goto"
sidebar_label: "Goto"
---

## Goto (Anweisung)

### Format

**goto** [Sprungmarke](./labelprogramsyntax.md)

### Beschreibung

Springt zur angegebenen Sprungmarke.

### Beispiel

    print "I";
    goto skipit
    print " don't";
    skipit: #
    print " want cookies."

gibt aus

    I want cookies.

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Hinweise

Seit Version 0.9.9.2 können [Goto](./goto.md), [Gosub](./gosubreturn.md) und Sprungmarken nicht in den Definitionen von [Function](./function.md) und [Subroutine](./subroutine.md) verwendet werden.
