---
title: "For"
sidebar_label: "For"
---

## For / Next (Anweisung)

### Format

**for** [Variable](./variables.md) = [Start_Ausdruck](./numericexpressions.md) **to** [End_Ausdruck](./numericexpressions.md) \[ **step** [Schrittweite_Ausdruck](./numericexpressions.md) \]\
(Tab)[Anweisung(en)](./programsyntax.md)\
**next** [Variable](./variables.md)

### Beschreibung

Die Befehle FOR und NEXT werden zusammen verwendet, um einen Befehl oder eine Gruppe von Befehlen eine bestimmte Anzahl von Malen auszuführen. Beim ersten Erreichen des FOR-Befehls wird die Variable auf den [Start_Ausdruck](./numericexpressions.md) gesetzt.\
Nach jedem NEXT-Befehl wird die Variable um 1 erhöht (die Voreinstellung) oder, wenn das optionale STEP angegeben ist, um den [Schrittweite_Ausdruck](./numericexpressions.md) – so lange, bis die Variable bei positiver Schrittweite größer als der [End_Ausdruck](./numericexpressions.md) ist oder bei negativer Schrittweite kleiner.

### Beispiel

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

zeigt

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                                                  |
|---------|--------------------------------------------------|
| 2.0.0.0 | Die Variable in der Next-Anweisung ist jetzt optional |
