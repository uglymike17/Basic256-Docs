---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Функция)

### Формат

subroutine имя_подпрограммы ( ***ref(**переменная**)**,переменная* )\
call имя_подпрограммы ( // ref(переменная),переменная// )\
\
function имя_функции ( ***ref(**переменная**)**,переменная* )\
имя_функции ( *ref(переменная),переменная* )\
возвращает [целое_выражение](./integerexpressions.md)

### Описание

По умолчанию значения передаются [подпрограммам](./subroutine.md) и [функциям](./function.md) по значению. Это значит, что значение, указанное при вызове, копируется в переменную, которая принадлежит процедуре и полностью локальна для неё.\
Объявление **ref()** позволяет передать процедуре ссылку на переменную или массив. Когда процедура меняет значение переменной, переданной по ссылке, изменение на самом деле происходит в исходной переменной, указанной при вызове.

### Пример

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # задать элементы массива
       for t = 0 to arraylen-1
          array[t]= t*t
        print array[t]
       next t
    end subroutine

    function totalarray(ref(array),arraylen)
       totalarray = 0
       for t = 0 to arraylen-1
          totalarray += array[t]
       next t
    end function

выводит\

    0
    1
    4
    9
    16
    25
    36
    49
    64
    81
    total=285

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.13 | Новое в этой версии |
