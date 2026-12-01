---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Anweisung)

### Format

**assigned**([Variable](./variables.md))\
**assigned**([Array_Variable\[i](./arrayelements.md)\])\
**assigned**([Array_Variable\[Zeile, Spalte](./arrayelements.md)\])\
**assigned**([Map_Variable\[Schlüssel](./mapelements.md)\])

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Gibt wahr zurück, wenn dieser Variable, diesem Array-Element oder diesem Map-Element ein Wert zugewiesen wurde, und falsch, wenn nicht oder wenn [Unassign](./unassign.md) den Wert gelöscht hat. Die Funktion hält das Programm nie an und ist deshalb der richtige Weg, eine Variable vor dem Lesen zu prüfen. Bei einer Map sagt sie, ob der Schlüssel in der Map vorhanden ist, genau wie [*Schlüssel* in *Map*](./mapelements.md). Ein Element eines mit [Dim](./dim.md) angelegten Arrays gilt als zugewiesen, weil DIM es mit 0 füllt.

### Beispiel

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

zeigt

    1
    0
    1
    0
    1
    0

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Versionsgeschichte

|         |                       |
|---------|-----------------------|
| 2.0.0.0 | Neu in dieser Version |
| 2.3.2   | Ein Map-Schlüssel, der nicht in der Map steht, gibt falsch zurück, statt Fehler 126 „Map key has not been assigned a value“ auszulösen |
