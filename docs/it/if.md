---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Istruzione)

### Formato

**if** [espressione_booleana](./booleanexpressions.md) **then** [istruzione](./programsyntax.md)\
**if** [espressione_booleana](./booleanexpressions.md) **then** [istruzione](./programsyntax.md) **else** [istruzione](./programsyntax.md)\
**if** [espressione_booleana](./booleanexpressions.md) **then** [istruzione_composta](./compoundstatementprogramsyntax.md)\
**if** [espressione_booleana](./booleanexpressions.md) **then** [istruzione_composta](./compoundstatementprogramsyntax.md) **else** [istruzione_composta](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [espressione_booleana](./booleanexpressions.md) **then**\
[istruzione/i](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [espressione_booleana](./booleanexpressions.md) **then**\
[istruzione/i](./programsyntax.md)\
**else**\
[istruzione/i](./programsyntax.md)\
**end if**

### Descrizione

Un IF su una sola riga valuta l'*espressione_booleana*; quando è vera vengono eseguite le [istruzioni](./programsyntax.md) dopo il then, altrimenti l'esecuzione continua alla riga successiva. Ci sono anche due forme di if su più righe: una con un blocco per il caso vero e una con un blocco per il caso vero e uno per il caso falso.

### Esempio

    print "Guess my letter - press a key"
    # aspetta che l'utente prema un tasto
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

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                                  |
|---------|----------------------------------|
| 0.9.4g | If/Then/Else/EndIf su più righe |
| 1.1.0.0 | Aggiunto If/Then/Else su una sola riga |
