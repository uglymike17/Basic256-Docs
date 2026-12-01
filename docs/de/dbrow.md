---
title: "Dbrow"
sidebar_label: "Dbrow"
---

## DBRow (Funktion)

### Format

**dbrow**\
**dbrow** ( )\
**dbrow** ( [Datenbanknummer](./integerexpressions.md) )\
**dbrow** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) )

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Funktion, die die Datensatzgruppe zur nächsten Zeile weiterschaltet. Gibt wahr zurück, wenn es eine Zeile gibt, und falsch, wenn das Ende der Datensatzgruppe erreicht ist.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
