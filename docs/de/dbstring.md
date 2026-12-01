---
title: "Dbstring"
sidebar_label: "Dbstring"
---

## DBString (Funktion)

### Format

**dbstring** ( [numerischer_Ausdruck](./numericexpressions.md) )\
**dbstring** ( [Datenbanknummer](./integerexpressions.md) , [numerischer_Ausdruck](./numericexpressions.md) )\
**dbstring** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [numerischer_Ausdruck](./numericexpressions.md) )\
**dbstring** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**dbstring** ( [Datenbanknummer](./integerexpressions.md) , [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**dbstring** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [Zeichenketten_Ausdruck](./stringexpressions.md) )\
gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt eine Zeichenkette aus der angegebenen Spaltennummer oder dem angegebenen Spaltennamen der aktuellen Zeile der offenen Datensatzgruppe zurück. Ist das Feld NULL, wird die leere Zeichenkette „“ zurückgegeben. Auf NULL kannst du mit der Funktion [DBNull](./dbnull.md) prüfen.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
| 0.9.9.22 | Spaltenname oder Alias hinzugefügt                  |
