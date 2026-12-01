---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Anweisung)

### Format

**arraybase** [0 oder 1](./integerexpressions.md)\
**array base** [0 oder 1](./integerexpressions.md)

### Beschreibung

Standardmäßig werden die Werte in einem Array mit einer ganzen Zahl von 0 bis eins weniger als die Länge des Arrays indiziert. Dieses Verhalten lässt sich mit der Anweisung arraybase ändern. Du kannst entweder 0 angeben (für die Standardindizierung) oder 1, damit die Indizierung bei 1 beginnt und bis zur Länge des Arrays geht.

### Beispiel

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Funktion)

### Format

**getarraybase**\
**getarraybase** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die aktuell gültige Array-Basis zurück – 0 oder 1 –, wie sie mit der Anweisung [ArrayBase](./arraybase.md) festgelegt wurde. Der Standardwert ist 0.

Das ist nützlich in einer [Function](./function.md), einer [Subroutine](./subroutine.md) oder einem [Modul](./modules.md), die Arrays korrekt indizieren müssen, egal welche Basis das aufrufende Programm gewählt hat.

### Beispiel

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

gibt aus

    indexing starts at 0
    indexing starts at 1

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.0 | Neu in dieser Version |
