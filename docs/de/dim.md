---
title: "Dim"
sidebar_label: "Dim"
---

## Dim (Anweisung)

### Format

#### Ein eindimensionales Array anlegen

**dim** [Variable](./variables.md) ( [Arraygröße](./integerexpressions.md) )\
**dim** [Variable](./variables.md) ( [Arraygröße](./integerexpressions.md) ) **fill** [Ausdruck](./expressions.md)\
**dim** [Variable](./variables.md) \[ [Arraygröße](./integerexpressions.md) \]\
**dim** [Variable](./variables.md) \[ [Arraygröße](./integerexpressions.md) \] **fill** [Ausdruck](./expressions.md)

#### Ein zweidimensionales Array anlegen

**dim** [Variable](./variables.md) ( [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md))\
**dim** [Variable](./variables.md) ( [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)) **fill** [Ausdruck](./expressions.md)\
**dim** [Variable](./variables.md) \[ [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)\]\
**dim** [Variable](./variables.md) \[ [Anzahl_Zeilen](./integerexpressions.md) , [Anzahl_Spalten](./integerexpressions.md)\] **fill** [Ausdruck](./expressions.md)

#### Ein Array mit einer Liste anlegen und füllen

**dim** [Variable](./variables.md) = [{ Liste ... }](./lists.md)\
**dim** [Variable](./variables.md)\[\] = [{ Liste ... }](./lists.md)\
**dim** [Variable](./variables.md) = [{ { Liste ... }, { Liste ... } ... }](./lists.md)\
**dim** [Variable](./variables.md)\[\] = [{ { Liste ... }, { Liste ... } ... }](./lists.md)

#### Ein Array in ein anderes kopieren

**dim** [Variable](./variables.md) = [Variable](./variables.md)\[\]\
**dim** [Variable](./variables.md)\[\] = [Variable](./variables.md)\[\]

#### Ein vorhandenes Array mit einem einzigen Wert füllen

**dim** [Variable](./variables.md) **fill** [Ausdruck](./expressions.md)\
**dim** [Variable](./variables.md)\[\] **fill** [Ausdruck](./expressions.md)

### Beschreibung

Legt ein neues eindimensionales Array der Länge *Ganzzahl* an oder ein zweidimensionales Array, das über *Zeile* und *Spalte* angesprochen wird. Jedes Element bekommt einen Anfangswert, damit es sofort gelesen werden kann: Eine Variable, deren Name auf **$** endet, wird mit der leeren Zeichenkette gefüllt, jede andere Variable mit der ganzen Zahl 0. Mit der Option fill kannst du stattdessen alle Elemente mit einem eigenen Wert füllen.\
Das erste Element eines Arrays hat den Index 0 (null). Die Indizes reichen von 0 bis Länge-1.

Mit der Anweisung **dim** lässt sich auch ein neues Array anlegen, das eine Kopie eines anderen Arrays ist. Die Form „DIM var = var“ legt dazu ein neues Array im Speicher an und kopiert alle Daten aus dem ursprünglichen Array hinein.

### Beispiel

    dim z = {1, 2, 3, 4, 5}
    print z[0] + " " + z[4]

gibt aus

    1 5

### Zweites Beispiel

    dim c(4)
    c[0] = "cow"
    c[1] = "brown"
    c[2] = "how"
    c[3] = "now"
    print c[2] + " " + c[3] + " ";
    print c[1] + " " + c[0] + "?"

gibt aus

    how now brown cow?

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Versionsgeschichte

|            |                                                    |
|------------|----------------------------------------------------|
| 1.99.99.55 | Dokumentation überarbeitet und Kopieren von Arrays hinzugefügt. |
| 1.99.99.56 | Klausel fill hinzugefügt                           |
| 1.99.99.57 | Weitere fill-Optionen hinzugefügt                  |
| 1.99.99.72 | \[\] beim Zuweisen eines Arrays an ein anderes hinzugefügt |
| 2.1        | Elemente werden mit 0 (oder "" bei einem $-Namen) gefüllt, statt ohne Wert zu bleiben |
