---
title: "Dbclose"
sidebar_label: "Dbclose"
---

## DBClose (Anweisung)

### Format

**dbclose**\
**dbclose** ( )\
**dbclose** [Datenbanknummer](./integerexpressions.md)\
**dbclose** ( [Datenbanknummer](./integerexpressions.md) )

### Beschreibung

Schließt eine offene SQLite-Datenbankdatei. Datenbankverbindungen sind von 0 bis 7 nummeriert. Wird die Datenbanknummer weggelassen, wird die Datenbankdatei \#0 geschlossen.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Siehe auch

[DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
