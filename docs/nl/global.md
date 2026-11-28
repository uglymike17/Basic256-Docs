---
title: "Global"
sidebar_label: "Global"
---

## Global (Opdracht)

### Formaat

**global** [global_variable_list](./variables.md)\

### Beschrijving

Global maakt een lijst van een of meer variabelen (gescheiden door komma's) die je ook binnen [Subroutines](./subroutine.md) en [Functions](./function.md) kan gebruiken en veranderen. Het kunnen gewone variabelen of tabelvariabelen zijn.

Globale variabelen kan je alleen buiten een blok-opdracht maken, en je maakt ze best VOORDAT je een [Function](./function.md) of [Subroutine](./subroutine.md) aanroept.

### Voorbeeld

    global a, name$
    dim a(10)
    dim name$(10)
    a = {1,4,6,8,45,34,76,98,43,12}
    name$ = {"Bob","Sue","Sam","Jim","Luis","Guido","Steve","Angela","Joe","Paul"} 
    t = 99
    call printnames()
    print t + " is niet veranderd - niet globaal"
    end

    subroutine printnames()
      for t = 0 to name$[?] -1
        print a[t] + " " + name$[t]
      next t
    end subroutine

toont\

    1 Bob
    4 Sue
    6 Sam
    8 Jim
    45 Luis
    34 Guido
    76 Steve
    98 Angela
    43 Joe
    12 Paul
    99 was unchanged - not global

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Nieuw in deze versie

0.9.9.1
