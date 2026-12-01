---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Anweisung)

### Format

**subroutine** Unterprogrammname ( [Funktionsvariablenliste](./functionvariablelist.md) )\
(Tab)[Anweisung(en)](./programsyntax.md)\
**end subroutine**

### Beschreibung

Legt ein Unterprogramm an, das null oder mehr Werte empfängt und verarbeitet. Ein Unterprogramm gibt keinen Wert zurück, es tut einfach, was du willst. Die Ausführung eines Unterprogramms endet, und die Kontrolle geht an das [aufrufende](./call.md) Programm zurück, wenn eine [Return](./return.md)-Anweisung ausgeführt oder die Anweisung *End Subroutine* erreicht wird. Alle Variablen, die im Unterprogramm verwendet und nicht vorher als [Global](./global.md) deklariert wurden, sind lokal und verändern die Werte im aufrufenden Code nicht.

Die Variablen eines Unterprogramms sind eine Liste aus null oder mehr Variablen, durch Kommas getrennt. Arrays und Variablen können mit der Angabe [Ref](./ref.md) als Referenz übergeben werden.

Unterprogramme können an beliebiger Stelle im Programm definiert werden, aber nicht innerhalb einer anderen [Function](./function.md), einer [Subroutine](./subroutine.md) oder eines Steuerblocks ([If/Then](./if.md), [Do/Until](./dountil.md), …).

### Beispiel

    # 100 zufällige Kreise
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

zeichnet\
![Kreise](@site/static/img/wiki/en/subroutine_circle.png)

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 0.9.9.1 | Neu in dieser Version |
