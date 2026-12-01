---
title: "Maps"
sidebar_label: "Maps"
---

## Maps

Maps, in Python auch als Dictionaries bekannt, werden mit der Anweisung [Map](./map.md) angelegt. Sie können Zahlen oder Zeichenketten enthalten. Auf ein bestimmtes Element einer Map greifst du mit eckigen Klammern und dem Zeichenketten-Schlüssel des Elements zu.

Du kannst den Operator [Array-Länge](./arraylength.md) \[?\] oder die Funktion [Length](./length.md) verwenden.

Intern werden Maps in alphabetischer Reihenfolge gespeichert. Mit der Anweisung [For Next](./fornext.md) kannst du eine Map bequem durchlaufen.

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "the class average is", total/length(grades)

zeigt

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.0 | Neu in dieser Version |
