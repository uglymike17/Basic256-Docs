---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Anweisung)

### Format

**do**\
(Tab)[Anweisung(en)](./programsyntax.md)\
**until** [boolescher_Ausdruck](./booleanexpressions.md)

### Beschreibung

Führt die [Anweisung(en)](./programsyntax.md) in der do-Schleife so lange aus, bis der [boolesche Ausdruck](./booleanexpressions.md) wahr ist. Do / Until führt die Anweisungen einmal oder öfter aus. Die Prüfung findet jeweils statt, nachdem der Code in der Schleife ausgeführt wurde.

### Beispiel

    t = 1
    do
      print t
      t = t + 1
    until t > 5

gibt aus

    1
    2
    3
    4
    5

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|        |                |
|--------|----------------|
| 0.9.4g | Neu in dieser Version |
