---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Оператор)

### Формат

**subroutine** имя_подпрограммы ( [список_переменных_функции](./functionvariablelist.md) )\
(tab)[оператор(ы)](./programsyntax.md)\
**end subroutine**

### Описание

Создаёт подпрограмму, которая получает ноль или более значений и обрабатывает их. Подпрограмма не возвращает значение — она просто делает то, что вам нужно. Выполнение подпрограммы заканчивается, и управление возвращается «[вызывающей](./call.md)» программе, когда выполняется оператор [Return](./return.md) или когда достигнут оператор *End Subroutine*. Все переменные, используемые внутри подпрограммы и не объявленные ранее как [Global](./global.md), локальны для подпрограммы и не меняют значения в вызывающем коде.

Переменные подпрограммы — это список из нуля или более переменных через запятую. Массивы и переменные можно передавать по ссылке с помощью определения [Ref](./ref.md).

Подпрограммы можно определять в любом месте программы, но нельзя внутри другой [функции](./function.md), [подпрограммы](./subroutine.md) или управляющего блока ([If/Then](./if.md), [Do/Until](./dountil.md), …).

### Пример

    # 100 случайных кругов
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

рисует\
![Круги](@site/static/img/wiki/en/subroutine_circle.png)

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|         |                |
|---------|----------------|
| 0.9.9.1 | Новое в этой версии |
