---
title: "Rem"
sidebar_label: "Rem"
---

## Rem (Anweisung)

### Format

**rem** *Kommentar*\
**\#** *Kommentar*

### Beschreibung

Zeilenkommentar. Eine Zeile, die mit REM (oder abgekürzt mit \#) beginnt, wird ignoriert.

Eine Bemerkung darf auch innerhalb der geschweiften Klammern { } einer [Liste](./lists.md) oder einer [Map-Liste](./maplist.md) stehen, die über mehrere Zeilen geht, sodass die Zeilen einer Tabelle beim Aufschreiben kommentiert werden können.

### Beispiel

    grid = {          # die ersten sechs ganzen Zahlen
       # die obere Reihe
       {1,2,3},
       # und die untere Reihe
       {4,5,6}
    }

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                                                                |
|---------|----------------------------------------------------------------|
| 2.1.2   | Eine Bemerkung darf innerhalb der Klammern einer Liste stehen  |
