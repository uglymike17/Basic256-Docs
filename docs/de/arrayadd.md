---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Anweisung)

### Format

**arrayadd** [Variable](./variables.md) , [Ausdruck](./expressions.md)\
**arrayadd** [Variable](./variables.md) , [Ausdruck](./expressions.md) , [Ausdruck](./expressions.md) ...\
**arrayadd** [Variable](./variables.md) , [Array](./arrays.md)

Das Array kann auch als [Variable](./variables.md)\[\] geschrieben werden.

### Beschreibung

Hängt Werte an das Ende eines Arrays an und macht es dadurch größer. Alles, was schon im Array steht, bleibt, wo es war.

- **Zwei oder mehr Werte** werden als eine neue Zeile unten an ein zweidimensionales Array angehängt. Es müssen so viele Werte sein, wie das Array Spalten hat.
- **Ein Wert**, der an ein eindimensionales Array angehängt wird, macht es um ein Element länger. So kann eine Liste Element für Element wachsen.
- Statt der Werte kann auch **ein Array** angegeben werden. Ein eindimensionales Array wird als eine Zeile von Werten verwendet, `arrayadd points, {x, y}` macht also dasselbe wie `arrayadd points, x, y`. Bei einem zweidimensionalen Array werden alle seine Zeilen nacheinander angehängt.

Enthält die Variable noch nichts, macht ArrayAdd daraus ein Array mit der Form dessen, was angehängt wird. So kann eine Tabelle oder eine Liste in einer Schleife aufgebaut werden, ohne vorher [Dim](./dim.md) aufzurufen.

Ein eindimensionales Array wird als zweidimensionales Array mit einer Zeile gespeichert. Werden zwei oder mehr Werte daran angehängt, entsteht deshalb eine zweite Zeile, und dafür muss die Liste genau so lang sein: `arrayadd a, 3, 4` macht aus `{1, 2}` ein 2-mal-2-Array. Um eine Liste um mehrere Elemente zu verlängern, hänge sie einzeln an.

#### Fehler

Eine Zeile, deren Anzahl an Werten nicht zur Spaltenzahl des Arrays passt, löst Fehler 14 (ERROR_ARRAYNITEMS) aus, und das Array bleibt unverändert. Das Anhängen an eine [Map](./map.md) oder an eine Variable, die einen einzelnen Wert statt eines Arrays enthält, löst Fehler 84 (ERROR_EXPECTEDARRAY) aus. Beide Fehler lassen sich mit [Try](./try.md) oder [OnError](./onerror.md) abfangen.

### Beispiel

    # eine Tabelle von Punkten, Zeile für Zeile aufgebaut
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # eine Liste, Element für Element
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "error " + lasterror
    end try

gibt aus

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    error 14

### Siehe auch

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.3.1   | Neu in dieser Version |
