---
title: "Redim"
sidebar_label: "Redim"
---

## Redim (Anweisung)

### Format

**redim** [Array_Variable](./arrays.md) ( *Ganzzahl* )\
**redim** [Array_Variable](./arrays.md) ( *Ganzzahl* ) **fill** [Ausdruck](./expressions.md)\
**redim** [Array_Variable](./arrays.md) \[ *Ganzzahl* \]\
**redim** [Array_Variable](./arrays.md) \[ *Ganzzahl* \] **fill** [Ausdruck](./expressions.md)
**redim** [Array_Variable](./arrays.md) ( [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md))\
**redim** [Array_Variable](./arrays.md) ( [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)) **fill** [Ausdruck](./expressions.md)\
**redim** [Array_Variable](./arrays.md) \[ [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)\]\
**redim** [Array_Variable](./arrays.md) \[ [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)\] **fill** [Ausdruck](./expressions.md)\

### Beschreibung

Ändert die Größe eines bereits angelegten Arrays und behält dabei die Daten. Wird ein Array vergrößert, bekommen die neuen Elemente einen Anfangswert, damit sie sofort gelesen werden können: die leere Zeichenkette bei einer Variable, deren Name auf **$** endet, und die ganze Zahl 0 bei jeder anderen Variable. Mit der Klausel fill gibst du ihnen stattdessen einen eigenen Anfangswert. In beiden Fällen erreicht die Füllung nur die neuen Elemente; die Werte, die schon im Array stehen, bleiben also immer erhalten. Wird ein Array verkleinert, gehen die am Ende abgeschnittenen Elemente verloren.

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Versionsgeschichte

|            |                                                    |
|------------|----------------------------------------------------|
| 0.9.5t     | Neu in dieser Version                              |
| 1.99.99.57 | fill für nicht zugewiesene Elemente hinzugefügt    |
| 2.1        | Neue Elemente werden mit 0 (oder "" bei einem $-Namen) gefüllt, statt ohne Wert zu bleiben |
