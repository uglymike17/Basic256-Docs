---
title: "Arrays"
sidebar_label: "Arrays"
---

## Arrays

Arrays werden mit dem Befehl [DIM](./dim.md) angelegt oder mit [REDIM](./redim.md) in der Größe verändert. Sie können Zahlen oder Zeichenketten enthalten. Auf ein bestimmtes Element eines Arrays greifst du mit eckigen Klammern und dem ganzzahligen Index des Elements zu, der bei null beginnt. Arrays können auch zweidimensional angelegt und angesprochen werden.\
Die [Länge eines Arrays](./arraylength.md) lässt sich mit \[?\], \[?,\] und \[,?\] am Ende der Array-Variable abfragen.

Standardmäßig wird ein Array mit einer ganzen Zahl von 0 bis Arraylänge-1 indiziert. Mit der Anweisung [ArrayBase](./arraybase.md) kannst du den Index auf den Bereich 1 bis Arraylänge umstellen.

### Werte an ein Array zuweisen

Es gibt fünf Wege, einem Array Werte zuzuweisen:

1\. Mit der Anweisung [Dim](./dim.md) Platz für das Array im Speicher des Computers reservieren und dann jedem Element einzeln einen Wert zuweisen.

    dim a(10)
    for t = 0 to a[?]-1
        a[t] = t
    next t

2\. Mit einer [Liste](./lists.md) ein Array anlegen und füllen.

    a = {{0,1,2},{3,4,5},{6,7,8}}

oder

    b[] = {1,2,3,4}

Eine Liste darf sich über mehrere Zeilen erstrecken, eine Zeile pro Reihe, und innerhalb der geschweiften Klammern eine [Bemerkung](./rem.md) enthalten.

    a = {{0,1,2},   # die oberste Reihe
         {3,4,5},
         {6,7,8}}

3\. Mit der Anweisung [Dim](./dim.md) ein vorhandenes Array in ein anderes kopieren.

    a = {1,2,3,4}
    dim b = a[]

4\. Mit den Funktionen [Explode](./explode.md) oder [Explodex](./explodex.md) eine Zeichenkette in ein Array zerlegen.

    a = explode("how now brown cow"," ")

5\. Mit dem Zuweisungsoperator [fill](./fill.md) (mit oder ohne [dim](./dim.md)).

    dim c fill "stuff"
    dim e[] fill 0
    b fill ""
    a[] fill -1

### Matrizenrechnung

Ein zweidimensionales Array lässt sich als Matrix aus Zeilen und Spalten lesen, und die [Mat](./mat.md)-Anweisungen addieren, subtrahieren, multiplizieren, transponieren und invertieren ganze Arrays in einer einzigen Anweisung.

### Arrays an eingebaute Funktionen und Anweisungen übergeben

Wenn du ein Array mit Daten übergibst, zum Beispiel an die Anweisung [sound](./sound.md), kannst du ein leeres Klammerpaar \[\] hinter den Variablennamen schreiben. Das wurde eingeführt, damit man eine gewöhnliche Variable und eine Variable mit einem Array von Werten nicht so leicht verwechselt.

### Versionsgeschichte

|            |                                                           |
|------------|-----------------------------------------------------------|
| 1.99.99.55 | dim kann ein Array in ein anderes kopieren                |
| 1.99.99.57 | Zuweisungsoperator fill hinzugefügt                       |
| 1.99.99.72 | Hinweis zur Übergabe von Arrays hinzugefügt               |
| 2.0.0.0    | Array-Basis kann geändert werden                          |
| 2.1.2      | Listen, die ein Array zuweisen, dürfen mehrere Zeilen umfassen |
