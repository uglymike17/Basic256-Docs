---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Opdracht)

### Formaat

**gosub** [label](./labelprogramsyntax.md)\
\
label:\
[opdracht(en)](./programsyntax.md)\
**return**

### Beschrijving

Springt naar het opgegeven label. Komt het programma een opdracht [Return](./return.md) tegen, dan gaat het verder op de regel na de Gosub. Een gosub mag andere gosubs aanroepen, maar alle variabelen worden gedeeld.

### Voorbeeld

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

toont\

    HelloHello
    9

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Opmerkingen

Sinds versie 0.9.9.2 kan je [Goto](./goto.md), [Gosub](./gosub.md) en labels niet gebruiken binnen een [Function](./function.md) of [Subroutine](./subroutine.md).
