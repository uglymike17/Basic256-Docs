---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Funktion)

### Format

**typeof** ( Ausdruck )\
**typeof** ( Variable )\
gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt eine Zahl zurück, die für den Typ des übergebenen Werts steht.

| Rückgabewerte   |       |                     |
|-----------------|-------|---------------------|
| Konstante       | Wert  | Typ                 |
| TYPE_UNASSIGNED | 0     | Variable ohne Wert  |
| TYPE_INT        | 1     | Ganze Zahl          |
| TYPE_FLOAT      | 2     | Dezimalzahl         |
| TYPE_STRING     | 3     | Zeichenkette        |
| TYPE_ARRAY      | 4     | Array-Variable      |
| TYPE_REF        | 5     | Variablenreferenz   |
| TYPE_MAP        | 6     | Map                 |

### Beispiel

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

zeigt etwa

    0
    1
    2
    3
    4

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Versionsgeschichte

|           |                       |
|-----------|-----------------------|
| 1.99.99.8 | Neu in dieser Version |
| 2.0.0.0   | Map hinzugefügt       |
