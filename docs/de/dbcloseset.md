---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (Anweisung)

### Format

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [Datenbanknummer](./integerexpressions.md)\
**dbcloseset** ( [Datenbanknummer](./integerexpressions.md) )\
**dbcloseset** [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md)\
**dbcloseset** ( [Datenbanknummer](./integerexpressions.md), [Datensatzgruppennummer](./integerexpressions.md) )

### Beschreibung

Schließt die aktuell offene Datensatzgruppe, die mit [DBOpenSet](./dbopenset.md) geöffnet wurde.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Siehe auch

[DBClose](./dbclose.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
