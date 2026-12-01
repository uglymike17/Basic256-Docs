---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Instrução)

### Formato

**gosub** [etiqueta](./labelprogramsyntax.md)\
\
etiqueta:\
[instrução(ões)](./programsyntax.md)\
**return**

### Descrição

Salta para a etiqueta indicada. Quando encontra uma instrução [Return](./return.md), o programa continua na linha a seguir ao Gosub. Um gosub pode chamar outros gosubs, mas todas as variáveis são partilhadas.

### Exemplo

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

vai mostrar

    HelloHello
    9

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Notas

Desde a versão 0.9.9.2, [Goto](./goto.md), [Gosub](./gosub.md) e as etiquetas não podem ser usados dentro de definições de [Function](./function.md) e [Subroutine](./subroutine.md).
