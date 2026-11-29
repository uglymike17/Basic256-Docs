---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Instrucción)

### Formato

**gosub** [etiqueta](./labelprogramsyntax.md)\
\
etiqueta:\
[instrucción(es)](./programsyntax.md)\
**return**

### Descripción

Salta a la etiqueta indicada. Al llegar a una instrucción [Return](./return.md), el programa continúa en la línea que sigue al Gosub. Un gosub puede llamar a otros gosubs, pero todas las variables son compartidas.

### Ejemplo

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

mostrará\

    HelloHello
    9

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Notas

Desde la versión 0.9.9.2, [Goto](./goto.md), [Gosub](./gosub.md) y las etiquetas no pueden usarse dentro de las definiciones de [Function](./function.md) y [Subroutine](./subroutine.md).
