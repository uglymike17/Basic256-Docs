---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (Anweisung)

### Format

**dbopenset** [SQL_Anweisung](./stringexpressions.md)\
**dbopenset** ( [SQL_Anweisung](./stringexpressions.md) )\
**dbopenset** [Datenbanknummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md)\
**dbopenset** ( [Datenbanknummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md) )\
**dbopenset** [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md)\
**dbopenset** ( [Datenbanknummer](./integerexpressions.md) , [Datensatzgruppennummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md) )\

### Beschreibung

Führt eine SQL-Anweisung aus und erzeugt eine Datensatzgruppe, die das Programm durchlaufen und deren Ergebnisse es verwenden kann.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Berechtigungen

Die Anweisung wird genauso geprüft wie bei [DbExecute](./dbexecute.md): `ATTACH
DATABASE` und `VACUUM INTO` nennen eine Datei, und für diese Datei gelten dieselben
Berechtigungen wie für jede andere. Siehe [Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
