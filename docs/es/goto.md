---
title: "Goto"
sidebar_label: "Goto"
---

## Goto (Instrucción)

### Formato

goto [etiqueta](./labelprogramsyntax.md)

### Descripción

Salta a la etiqueta indicada.

### Ejemplo

    print "I";
    goto skipit
    print " don't";
    skipit: #
    print " want cookies."

mostrará

    I want cookies.

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Notas

Desde la versión 0.9.9.2, [Goto](./goto.md), [Gosub](./gosubreturn.md) y las etiquetas no pueden usarse dentro de las definiciones de [Function](./function.md) y [Subroutine](./subroutine.md).
