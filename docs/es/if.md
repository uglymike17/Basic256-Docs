---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Instrucción)

### Formato

**if** [expresión_booleana](./booleanexpressions.md) **then** [instrucción](./programsyntax.md)\
**if** [expresión_booleana](./booleanexpressions.md) **then** [instrucción](./programsyntax.md) **else** [instrucción](./programsyntax.md)\
**if** [expresión_booleana](./booleanexpressions.md) **then** [instrucción_compuesta](./compoundstatementprogramsyntax.md)\
**if** [expresión_booleana](./booleanexpressions.md) **then** [instrucción_compuesta](./compoundstatementprogramsyntax.md) **else** [instrucción_compuesta](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [expresión_booleana](./booleanexpressions.md) **then**\
[instrucción(es)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [expresión_booleana](./booleanexpressions.md) **then**\
[instrucción(es)](./programsyntax.md)\
**else**\
[instrucción(es)](./programsyntax.md)\
**end if**

### Descripción

Un IF de una sola línea evalúa la *expresión_booleana*; si es verdadera, se ejecutan las [instrucciones](./programsyntax.md) que siguen a then; si no, la ejecución continúa en la línea siguiente. También hay dos formas de if de varias líneas: una con un bloque para el caso verdadero y otra con un bloque para el caso verdadero y otro para el caso falso.

### Ejemplo

    print "Guess my letter - press a key"
    # esperar a que el usuario pulse una tecla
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

### Véase también

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historial

|         |                                              |
|---------|----------------------------------------------|
| 0.9.4g  | If/Then/Else/EndIf de varias líneas          |
| 1.1.0.0 | Se añadió If/Then/Else de una sola línea     |
