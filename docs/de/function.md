---
title: "Function"
sidebar_label: "Function"
---

## Function (Anweisung)

### Format

**function** Funktionsname ( [Funktionsvariablenliste](./functionvariablelist.md) )\
(Tab)[Anweisung(en)](./programsyntax.md)\
**end function**

### Beschreibung

Legt eine Funktion an, die null oder mehr Werte empfängt, sie verarbeitet und einen Wert zurückgibt. Eine Funktion kann Zeichenketten, ganze Zahlen und Gleitkommazahlen zurückgeben – entweder, indem eine [Return](./return.md)-Anweisung mit einem Wert ausgeführt wird, oder indem dem Namen der Funktion ein Wert zugewiesen und dann die Anweisung *End Function* erreicht wird. Alle Variablen, die in der Funktion verwendet werden, sind lokal und verändern die Werte im aufrufenden Code nicht.

Die Funktionsvariablen sind eine Liste aus null oder mehr Variablen, durch Kommas getrennt. Arrays und Variablen können mit der Angabe [Ref](./ref.md) als Referenz übergeben werden.

Funktionen können an beliebiger Stelle im Programm definiert werden, aber nicht innerhalb einer anderen Funktion, einer [Subroutine](./subroutine.md) oder eines Steuerblocks ([If/Then](./if.md), [Do/Until](./do.md), …).

### Beispiel

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

zeigt\

    HelloHello
    18
    9

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|          |                                         |
|----------|-----------------------------------------|
| 0.9.9.1  | Neu in dieser Version                   |
| 1.99.99. | Typ von Variable/Funktion entfernt      |
