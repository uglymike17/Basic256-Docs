---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Оператор)

### Формат

**for each** [переменная](./variables.md) **in** [массив](./arrays.md)\
(tab)[оператор(ы)](./programsyntax.md)\
**next** [переменная](./variables.md)

**for each** [ключ](./variables.md) **in** [map](./maps.md)\
(tab)[оператор(ы)](./programsyntax.md)\
**next** [переменная](./variables.md)

**for each** [ключ](./variables.md) **-\>** [значение](./variables.md) **in** [map](./maps.md)\
(tab)[оператор(ы)](./programsyntax.md)\
**next** [переменная](./variables.md)

### Описание

Команды FOREACH и NEXT используются, чтобы пройти в цикле по элементам списка, массива или map. Каждый элемент по очереди помещается в переменную.

Двумерный массив обходится по столбцам первой строки, затем второй строки и так далее…

### Пример

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

выводит

    1
    2
    3
    4
    a
    b
    c

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.0 | Новое в этой версии |
