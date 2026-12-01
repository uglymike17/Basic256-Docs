---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Anweisung)

### Format

#### Ein eindimensionales Array sortieren

**sort** [Variable](./variables.md)\
**sort** [Variable](./variables.md) , *Optionen*

#### Die Zeilen eines zweidimensionalen Arrays sortieren

**sort** [Variable](./variables.md) , [Spalte](./integerexpressions.md)\
**sort** [Variable](./variables.md) , [Spalte](./integerexpressions.md) , *Optionen*

wobei *Optionen* eine oder mehrere der Angaben **ascending**, **descending** und **ignorecase** sind, durch Kommas getrennt, in beliebiger Reihenfolge. Das Array kann auch als [Variable](./variables.md)\[\] geschrieben werden.

### Beschreibung

Sortiert ein Array an Ort und Stelle: Das Array selbst wird geordnet, und es wird nichts zurückgegeben.

Bei einem eindimensionalen Array werden die Elemente geordnet. Bei einem zweidimensionalen Array werden die Zeilen geordnet, wobei die Werte einer Spalte als Schlüssel dienen: Jede Zeile wandert als Ganzes, ein in einer Zeile gespeicherter Datensatz bleibt also beisammen. Die Spalte wird wie jeder andere Index ab [ArrayBase](./arraybase.md) gezählt. Wird keine Spalte angegeben, wird die erste verwendet.

Die Optionen sind:

| Option | Bedeutung |
|--------|---------|
| **ascending** | Das Kleinste zuerst. Das ist die Voreinstellung; man schreibt es also nur, damit ein Programm leichter zu lesen ist. |
| **descending** | Das Größte zuerst. |
| **ignorecase** | Zeichenketten ohne Rücksicht auf Groß- und Kleinschreibung vergleichen, sodass „apple“ vor „Banana“ kommt. Ohne diese Option kommen alle Großbuchstaben vor allen Kleinbuchstaben. |

**ascending** und **descending** dürfen nicht beide angegeben werden, und keine Option darf zweimal vorkommen; beides ist ein Fehler beim Übersetzen des Programms.

#### Was vor was kommt

- Zahlen werden nach ihrem Wert verglichen, ganze Zahlen und Dezimalzahlen gemeinsam.
- Zeichenketten werden Buchstabe für Buchstabe verglichen. Eine Zeichenkette aus Ziffern wie „10“ bleibt eine Zeichenkette und wird nicht als die Zahl 10 verglichen.
- Alle Zahlen kommen vor allen Zeichenketten. Descending kehrt das um, dann kommen die Zeichenketten zuerst.
- Elemente ohne Wert, weil sie mit [Unassign](./unassign.md) gelöscht wurden, kommen immer ans Ende, ob aufsteigend oder absteigend.

#### Nach mehr als einer Spalte sortieren

Die Sortierung ist stabil: Zeilen mit gleichem Schlüssel behalten ihre bisherige Reihenfolge. Deshalb lässt sich eine Tabelle nach zwei Spalten sortieren, indem man sie zweimal sortiert – zuerst nach der weniger wichtigen Spalte und dann nach der wichtigeren. Im Beispiel unten werden die Spieler zuerst nach Namen und dann nach Punkten sortiert, sodass Spieler mit gleichen Punkten in Namensreihenfolge herauskommen.

#### Fehler

Das Sortieren einer [Map](./map.md) oder einer Variable, die einen einzelnen Wert statt eines Arrays enthält, löst Fehler 84 (ERROR_EXPECTEDARRAY) aus. Eine Spalte, die es im Array nicht gibt, löst Fehler 15 (ERROR_ARRAYINDEX) aus. Beide lassen sich mit [Try](./try.md) oder [OnError](./onerror.md) abfangen.

### Beispiel

    names = {"pear", "apple", "Fig", "banana"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # ein zweidimensionales Array: jede Zeile ist ein Spieler mit seinen Punkten
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # höchste Punktzahl zuerst; Spieler mit gleichen Punkten bleiben in Namensreihenfolge
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

gibt aus

    Fig, apple, banana, pear
    apple, banana, Fig, pear
    pear, Fig, banana, apple
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3.0   | Neu in dieser Version |
