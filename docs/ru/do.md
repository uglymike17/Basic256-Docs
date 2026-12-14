---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Оператор)

### Формат

**do**\
(tab)[оператор(ы)](./programsyntax.md)\
**until** [логическое_выражение](./booleanexpressions.md)

### Описание

Выполняет [оператор(ы)](./programsyntax.md) внутри цикла do, пока [логическое_выражение](./booleanexpressions.md) не станет истинным. Do / Until выполняет операторы один или более раз. Проверка делается после каждого выполнения кода в цикле.

### Пример

    t = 1
    do
      print t
      t = t + 1
    until t > 5

выведет

    1
    2
    3
    4
    5

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|        |                |
|--------|----------------|
| 0.9.4g | Новое в этой версии |
