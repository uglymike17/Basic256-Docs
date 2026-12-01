---
title: "Listen"
sidebar_label: "Listen"
---

## Array-Listen – ein- und zweidimensionale Werte

Eine Array-Liste ist entweder eine eindimensionale Menge von Werten, durch Kommas getrennt und in geschweifte Klammern { } eingeschlossen, oder eine Liste von Array-Listen mit zweidimensionalen Daten. Array-Listen kannst du in vielen Anweisungen verwenden, die Arrays erwarten, und mit ihnen Arrays ohne die Anweisung dim anlegen.

Auch die Funktionen [Explode](./explode.md) und [Explodex](./explodex.md) geben eine Liste zurück, die überall verwendet werden kann, wo Listen erlaubt sind.

### Beispiel

    words = {"how","now","brown","cow"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Eine Liste über mehrere Zeilen schreiben

Eine Liste darf über so viele Zeilen gehen, wie nötig sind, damit sie gut lesbar ist. Innerhalb der geschweiften Klammern { } beendet ein Zeilenende die Anweisung nicht, sodass die Zeilen einer zweidimensionalen Liste jeweils in eine eigene Zeile geschrieben werden können. Die Klammern selbst dürfen in eigenen Zeilen stehen, und Leerzeilen zwischen den Reihen werden ignoriert.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

Auch eine [Bemerkung](./rem.md) darf innerhalb der Klammern stehen, sodass die Reihen beim Aufschreiben kommentiert werden können.

    grid = {              # die ersten sechs ganzen Zahlen
       # die obere Reihe
       {1,2,3},
       # und die untere Reihe
       {4,5,6}
    }

Dasselbe gilt für eine [Map-Liste](./maplist.md).

### Versionsgeschichte

|  |  |
|----|----|
| 1.99.99.55 | Zweidimensionale Listen hinzugefügt |
| 2.0.0.0 | Unterschied zwischen einer Werteliste (Array) und einer [Map-Liste – Schlüssel und Werte](./maplist.md) klargestellt |
| 2.1.2 | Listen dürfen über mehrere Zeilen gehen und Bemerkungen innerhalb der Klammern enthalten |
