---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Anweisung)

### Format

**for each** [Variable](./variables.md) **in** [Array](./arrays.md)\
(Tab)[Anweisung(en)](./programsyntax.md)\
**next** [Variable](./variables.md)

**for each** [Schlüssel](./variables.md) **in** [Map](./maps.md)\
(Tab)[Anweisung(en)](./programsyntax.md)\
**next** [Variable](./variables.md)

**for each** [Schlüssel](./variables.md) **-\>** [Wert](./variables.md) **in** [Map](./maps.md)\
(Tab)[Anweisung(en)](./programsyntax.md)\
**next** [Variable](./variables.md)

### Beschreibung

Mit den Befehlen FOREACH und NEXT durchläuft man die Elemente einer Liste, eines Arrays oder einer Map. Jedes Element wird nacheinander in die Variable gelegt.

Ist das Array zweidimensional, werden zuerst die Spalten der ersten Zeile durchlaufen, dann die der zweiten Zeile …

### Beispiel

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

zeigt

    1
    2
    3
    4
    a
    b
    c

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.0 | Neu in dieser Version |
