---
title: "For"
sidebar_label: "For"
---

## For / Next (Оператор)

### Формат

**for** [переменная](./variables.md) = [начальное_выражение](./numericexpressions.md) **to** [конечное_выражение](./numericexpressions.md) \[ **step** [выражение_шага](./numericexpressions.md) \]\
(tab)[оператор(ы)](./programsyntax.md)\
**next** [переменная](./variables.md)

### Описание

Команды FOR и NEXT используются вместе, чтобы выполнить команду или группу команд заданное число раз. Когда команда FOR встречается впервые, переменной присваивается [начальное_выражение](./numericexpressions.md).\
После каждой команды NEXT переменная увеличивается на 1 (по умолчанию) или на [выражение_шага](./numericexpressions.md), если указан необязательный STEP, — до тех пор, пока переменная не станет больше [конечного_выражения](./numericexpressions.md) при положительном шаге или меньше [конечного_выражения](./numericexpressions.md) при отрицательном.

### Пример

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

выводит

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|         |                                            |
|---------|--------------------------------------------|
| 2.0.0.0 | Переменная в операторе Next теперь необязательна |
