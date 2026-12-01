---
title: "Case"
sidebar_label: "Case"
---

## Begin Case / Case / End Case (Anweisung)

### Format

**begin case**\
(Tab)**case** [boolescher_Ausdruck](./booleanexpressions.md)\
(Tab)(Tab)[Anweisung(en)](./programsyntax.md)\
(Tab)**case** [boolescher_Ausdruck](./booleanexpressions.md)\
(Tab)(Tab)[Anweisung(en)](./programsyntax.md)\
(Tab)**else**\
(Tab)(Tab)[Anweisung(en)](./programsyntax.md)\
**end case**

### Beschreibung

Mit der **case**-Struktur kann man mehrere Bedingungen nacheinander prüfen. Nur die erste wahre Bedingung wird ausgeführt, alle anderen werden übersprungen. Steht als letzte Bedingung ein optionales **else**, wird es ausgeführt, wenn keine andere Bedingung zutrifft.

### Beispiel

    for t = 1 to 10
       begin case
          case t < 3
             print t + " is less than 3"
          case t < 7
             print t + " is less than 7 but 3 or larger"
          else
             print t +  " is 7 or larger"
       end case
    next t

zeigt:

    1 is less than 3
    2 is less than 3
    3 is less than 7 but 3 or larger
    4 is less than 7 but 3 or larger
    5 is less than 7 but 3 or larger
    6 is less than 7 but 3 or larger
    7 is 7 or larger
    8 is 7 or larger
    9 is 7 or larger
    10 is 7 or larger

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 1.0.0.9 | Neu in dieser Version |
