---
title: "While"
sidebar_label: "While"
---

## While / End While (Оператор)

### Формат

**while** [логическое_выражение](./booleanexpressions.md)\
(tab)[оператор(ы)](./programsyntax.md)\
**end while**

### Описание

Выполняет [оператор(ы)](./programsyntax.md) внутри цикла while, пока [логическое_выражение](./booleanexpressions.md) не станет ложным. While / End While выполняет операторы ноль или более раз. Проверка делается до выполнения кода в цикле.

### Пример

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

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
