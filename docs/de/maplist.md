---
title: "Map-Listen"
sidebar_label: "Map-Listen"
---

## Map-Listen – Schlüssel und Werte

Eine Map-Liste ist eine Zuordnung von Zeichenketten-Schlüsseln zu Werten. Schlüssel und Wert werden durch **‘-\>’** getrennt, Schlüssel-Wert-Paare durch Kommas **‘,’**. Denk daran: Maps werden automatisch nach ihren Schlüsseln sortiert, und auch eine Map-Liste wird beim Ausführen automatisch sortiert.

Map-Listen kannst du in vielen Anweisungen verwenden, die Maps erwarten, und mit ihnen eine Map ohne die Anweisung [map](./map.md) anlegen.

Eine Map-Liste darf über so viele Zeilen gehen wie nötig, ein Paar pro Zeile, mit einer [Bemerkung](./rem.md) innerhalb der Klammern. Siehe [Listen](./lists.md).

### Beispiel

    inventory = {"apple"->.27,"bananna"->.18,"orange"->.43, "grapefruit"->1.02}
    print "fruit","price"
    foreach f -> p in inventory
        ? f,p
    next

### Versionsgeschichte

|         |                         |
|---------|-------------------------|
| 2.0.0.0 | Map-Listen hinzugefügt  |
| 2.1.2 | Map-Listen dürfen über mehrere Zeilen gehen und Bemerkungen innerhalb der Klammern enthalten |
