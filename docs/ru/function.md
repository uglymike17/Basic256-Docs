---
title: "Function"
sidebar_label: "Function"
---

## Function (Оператор)

### Формат

**function** имя_функции ( [список_переменных_функции](./functionvariablelist.md) )\
(tab)[оператор(ы)](./programsyntax.md)\
**end function**

### Описание

Создаёт функцию, которая получает ноль или более значений, обрабатывает их и возвращает значение. Функция может вернуть строку, целое или дробное число; значение возвращается выполнением оператора [Return](./return.md) со значением или присваиванием значения имени функции с последующим выполнением оператора *End Function*. Все переменные, используемые внутри функции, локальны для неё и не меняют значений в вызывающем коде.

Переменные функции — это список из нуля или более переменных через запятую. Массивы и переменные можно передавать по ссылке с помощью [Ref](./ref.md).

Функции можно определять в любом месте программы, но нельзя определять внутри другой функции, [подпрограммы](./subroutine.md) или управляющего блока ([If/Then](./if.md), [Do/Until](./do.md), …)

### Пример

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

выведет\

    HelloHello
    18
    9

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|          |                                |
|----------|--------------------------------|
| 0.9.9.1  | Новое в этой версии |
| 1.99.99. | Убран тип переменной/функции |
