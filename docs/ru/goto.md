---
title: "Goto"
sidebar_label: "Goto"
---

## Goto (Оператор)

### Формат

goto [метка](./labelprogramsyntax.md)

### Описание

Переходит к указанной метке.

### Пример

    print "I";
    goto skipit
    print " don't";
    skipit: #
    print " want cookies."

выведет

    I want cookies.

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Примечания

Начиная с версии 0.9.9.2 [Goto](./goto.md), [Gosub](./gosubreturn.md) и метки нельзя использовать в определениях [функций](./function.md) и [подпрограмм](./subroutine.md).
