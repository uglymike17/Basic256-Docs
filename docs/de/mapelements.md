---
title: "Map-Elemente"
sidebar_label: "Map-Elemente"
---

## Map-Elemente

### Format

**map** \[ [Schlüssel](./stringexpressions.md) \]

### Beschreibung

Nachdem du mit der Anweisung [Map](./map.md) festgelegt hast, dass eine Variable eine Map ist, kannst du Werte in der Map setzen und abrufen, indem du den Schlüssel in eckige Klammern schreibst.

Schlüssel sollten Zeichenketten-Werte bzw. -Ausdrücke sein. Verwendest du eine ganze Zahl oder eine Gleitkommazahl als Schlüssel, wird sie in eine Zeichenkette umgewandelt. Schlüssel unterscheiden Groß- und Kleinschreibung: "Ann" und "ann" sind zwei verschiedene Schlüssel.

Einen Schlüssel zu lesen, der nicht in der Map steht, ergibt Fehler 126, „Map key has not been assigned a value“, genauso wie das Lesen einer Variable, der nie ein Wert zugewiesen wurde (wie er gemeldet wird, richtet sich nach der Einstellung „Verhalten bei nicht zugewiesenen Variablen zur Laufzeit“). Um zu fragen, ob ein Schlüssel vorhanden ist, nimm **in**: *Schlüssel* **in** *Map* ist wahr, wenn die Map diesen Schlüssel hat, und falsch, wenn nicht, und hält das Programm nie an. [Assigned](./assigned.md) gibt dieselbe Antwort.

### Beispiel

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

zeigt

    Bob is not in the map
    1

Vor BASIC256 2.3.2 lösten auch **in** und **assigned** bei einem fehlenden Schlüssel Fehler 126 aus.

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
