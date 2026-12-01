---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Instrução)

### Formato

**if** [expressão_booleana](./booleanexpressions.md) **then** [instrução](./programsyntax.md)\
**if** [expressão_booleana](./booleanexpressions.md) **then** [instrução](./programsyntax.md) **else** [instrução](./programsyntax.md)\
**if** [expressão_booleana](./booleanexpressions.md) **then** [instrução_composta](./compoundstatementprogramsyntax.md)\
**if** [expressão_booleana](./booleanexpressions.md) **then** [instrução_composta](./compoundstatementprogramsyntax.md) **else** [instrução_composta](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [expressão_booleana](./booleanexpressions.md) **then**\
[instrução(ões)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [expressão_booleana](./booleanexpressions.md) **then**\
[instrução(ões)](./programsyntax.md)\
**else**\
[instrução(ões)](./programsyntax.md)\
**end if**

### Descrição

Um IF numa só linha avalia a *expressão_booleana*; quando é verdadeira, são executadas as [instruções](./programsyntax.md) a seguir ao then, caso contrário a execução continua na linha seguinte. Há também duas formas de if em várias linhas: uma com um bloco para o caso verdadeiro e outra com um bloco para o caso verdadeiro e outro para o caso falso.

### Exemplo

    print "Guess my letter - press a key"
    # esperar que o utilizador carregue numa tecla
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

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|         |                                  |
|---------|----------------------------------|
| 0.9.4g | If/Then/Else/EndIf em várias linhas |
| 1.1.0.0 | Acrescentado If/Then/Else numa só linha |
