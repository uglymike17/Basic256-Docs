---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Оператор)

### Формат

**if** [логическое_выражение](./booleanexpressions.md) **then** [оператор](./programsyntax.md)\
**if** [логическое_выражение](./booleanexpressions.md) **then** [оператор](./programsyntax.md) **else** [оператор](./programsyntax.md)\
**if** [логическое_выражение](./booleanexpressions.md) **then** [составной_оператор](./compoundstatementprogramsyntax.md)\
**if** [логическое_выражение](./booleanexpressions.md) **then** [составной_оператор](./compoundstatementprogramsyntax.md) **else** [составной_оператор](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [логическое_выражение](./booleanexpressions.md) **then**\
[оператор(ы)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [логическое_выражение](./booleanexpressions.md) **then**\
[оператор(ы)](./programsyntax.md)\
**else**\
[оператор(ы)](./programsyntax.md)\
**end if**

### Описание

Однострочный IF вычисляет *логическое_выражение*; если оно истинно, выполняются [оператор(ы)](./programsyntax.md) после then, иначе выполнение продолжается со следующей строки. Есть также две формы многострочного if: с блоком кода для истинного случая и с блоками для истинного и ложного случаев.

### Пример

    print "Guess my letter - press a key"
    # ждать, пока пользователь нажмёт клавишу
    do
      a = key
      pause .01
    until a <> 0
    #
    if chr(a) = "Z" then
       print "Yippie, you pressed the Z key!!!"
    else
       print "darn, you pressed something else."
    end if
    #
    end

### См. также

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### История

|         |                                  |
|---------|----------------------------------|
| 0.9.4g  | Многострочный If/Then/Else/EndIf |
| 1.1.0.0 | Добавлен однострочный If/Then/Else |
