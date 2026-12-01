---
title: "While"
sidebar_label: "While"
---

## While / End While (Anweisung)

### Format

**while** [boolescher_Ausdruck](./booleanexpressions.md)\
(Tab)[Anweisung(en)](./programsyntax.md)\
**end while**

### Beschreibung

Führt die [Anweisung(en)](./programsyntax.md) in der while-Schleife aus, bis der [boolesche Ausdruck](./booleanexpressions.md) falsch ist. While / End While führt die Anweisungen null-mal oder öfter aus. Die Prüfung findet jeweils statt, bevor der Code in der Schleife ausgeführt wird.

### Beispiel

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

zeigt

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
