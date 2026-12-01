---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Anweisung)

### Format

**if** [boolescher_Ausdruck](./booleanexpressions.md) **then** [Anweisung](./programsyntax.md)\
**if** [boolescher_Ausdruck](./booleanexpressions.md) **then** [Anweisung](./programsyntax.md) **else** [Anweisung](./programsyntax.md)\
**if** [boolescher_Ausdruck](./booleanexpressions.md) **then** [zusammengesetzte_Anweisung](./compoundstatementprogramsyntax.md)\
**if** [boolescher_Ausdruck](./booleanexpressions.md) **then** [zusammengesetzte_Anweisung](./compoundstatementprogramsyntax.md) **else** [zusammengesetzte_Anweisung](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [boolescher_Ausdruck](./booleanexpressions.md) **then**\
[Anweisung(en)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [boolescher_Ausdruck](./booleanexpressions.md) **then**\
[Anweisung(en)](./programsyntax.md)\
**else**\
[Anweisung(en)](./programsyntax.md)\
**end if**

### Beschreibung

Ein einzeiliges IF wertet den *booleschen Ausdruck* aus; ist er wahr, werden die [Anweisung(en)](./programsyntax.md) nach dem then ausgeführt, sonst geht es mit der nächsten Zeile weiter. Außerdem gibt es zwei Formen einer mehrzeiligen if-Anweisung: eine mit einem Block für den Fall „wahr“ und eine mit einem Block für „wahr“ und einem für „falsch“.

### Beispiel

    print "Guess my letter - press a key"
    # warten, bis der Benutzer eine Taste drückt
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

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                                      |
|---------|--------------------------------------|
| 0.9.4g  | Mehrzeiliges If/Then/Else/EndIf      |
| 1.1.0.0 | Einzeiliges If/Then/Else hinzugefügt |
