---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Funktion)

### Format

**dbnull** ( [numerischer_Ausdruck](./numericexpressions.md) )\
**dbnull** ( [Datenbanknummer](./integerexpressions.md) , [numerischer_Ausdruck](./numericexpressions.md) )\
**dbnull** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [numerischer_Ausdruck](./numericexpressions.md) )\
**dbnull** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**dbnull** ( [Datenbanknummer](./integerexpressions.md) , [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**dbnull** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [Zeichenketten_Ausdruck](./stringexpressions.md) )\
gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Gibt [wahr](./booleanexpressions.md) zurück, wenn die angegebene Spalte (Nummer oder Name) der aktuellen Zeile der offenen Datensatzgruppe den Wert NULL hat. Enthält das Feld einen Wert, wird [falsch](./booleanexpressions.md) zurückgegeben.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.23 | Neu in dieser Version |
