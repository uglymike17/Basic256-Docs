---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (Оператор)

### Формат

**gosub** [метка](./labelprogramsyntax.md)\
\
метка:\
[оператор(ы)](./programsyntax.md)\
**return**

### Описание

Переходит к указанной метке. Встретив оператор [Return](./return.md), программа продолжает работу со строки, следующей за Gosub. Из gosub можно вызывать другие gosub, но все переменные общие.

### Пример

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

выведет\

    HelloHello
    9

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Примечания

Начиная с версии 0.9.9.2 [Goto](./goto.md), [Gosub](./gosub.md) и метки нельзя использовать в определениях [функций](./function.md) и [подпрограмм](./subroutine.md).
