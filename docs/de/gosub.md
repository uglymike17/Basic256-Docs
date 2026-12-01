---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Anweisung)

### Format

**gosub** [Sprungmarke](./labelprogramsyntax.md)\
\
Sprungmarke:\
[Anweisung(en)](./programsyntax.md)\
**return**

### Beschreibung

Springt zur angegebenen Sprungmarke. Trifft das Programm auf eine [Return](./return.md)-Anweisung, macht es in der Zeile nach dem Gosub weiter. Gosubs dürfen andere Gosubs aufrufen, aber alle Variablen werden gemeinsam benutzt.

### Beispiel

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

zeigt\

    HelloHello
    9

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Hinweise

Seit Version 0.9.9.2 können [Goto](./goto.md), [Gosub](./gosub.md) und Sprungmarken nicht in den Definitionen von [Function](./function.md) und [Subroutine](./subroutine.md) verwendet werden.
