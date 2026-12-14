---
title: "Rem"
sidebar_label: "Rem"
---

## Rem (Оператор)

### Формат

**rem** *комментарий*\
**\#** *комментарий*

### Описание

Комментарий в строке. Строка, начинающаяся с REM (или сокращённо с \#), пропускается.

Комментарий можно также писать внутри фигурных скобок { } [списка](./lists.md) или [списка map](./maplist.md), занимающего несколько строк, чтобы снабжать строки таблицы пояснениями.

### Пример

    grid = {          # первые шесть целых чисел
       # верхняя строка
       {1,2,3},
       # и нижняя строка
       {4,5,6}
    }

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|         |                                                          |
|---------|----------------------------------------------------------|
| 2.1.2   | Внутри фигурных скобок списка можно писать комментарий |
