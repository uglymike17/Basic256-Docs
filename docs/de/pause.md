---
title: "Pause"
sidebar_label: "Pause"
---

## Pause (Anweisung)

### Format

**pause** [numerischer_Ausdruck](./numericexpressions.md)\
**pause** ([numerischer_Ausdruck](./numericexpressions.md))

### Beschreibung

Hält die Ausführung für die angegebene Anzahl von Sekunden an. Die Sekunden dürfen eine Dezimalzahl sein, Wartezeiten unter einer Sekunde sind also möglich.

Gewartet wird bis zu einem festen Zeitpunkt, deshalb kehrt **pause** nie zu früh zurück und ist auf etwa eine Millisekunde genau. Kein Computer schläft exakt – ein beschäftigter Rechner kann das Programm immer etwas zu spät zurückgeben –, aber diese Verspätung summiert sich über eine Folge von Pausen nicht, weil jede ab ihrem eigenen Beginn gemessen wird und nicht ab dem Ende der vorigen.

Eine Pause von null oder weniger bewirkt gar nichts. Jede Länge bis zu einem Tag wird abgewartet.

Ein Druck auf die Stopp-Schaltfläche beendet ein Programm, das gerade in einer **pause** steckt, sofort und nicht erst, wenn die Pause abgelaufen ist.

Um eine Zeichenschleife zu takten, nimm [FrameRate](./framerate.md) statt **pause**. **pause** wartet *eine Zeitspanne lang*; eine Schleife, die mit **pause** 1/60 endet, braucht also die Zeichenzeit eines Bildes *plus* eine Sechzigstelsekunde und läuft deshalb immer langsamer als sechzig Bilder pro Sekunde. [FrameRate](./framerate.md) wartet, *bis* das nächste Bild fällig ist, und berücksichtigt so die Zeichenzeit.

### Beispiel

    print "Starting the wait"
    pause 0.5
    print "Half a second later"

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [FrameRate](./framerate.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Msec](./msec.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                                                                          |
|---------|--------------------------------------------------------------------------|
| 2.2     | Wartet bis zu einem festen Zeitpunkt, ist daher nicht mehr zu kurz, und Stopp unterbricht es. |
