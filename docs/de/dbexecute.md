---
title: "Dbexecute"
sidebar_label: "Dbexecute"
---

## DBExecute (Anweisung)

### Format

**dbexecute** [SQL_Anweisung](./stringexpressions.md)\
**dbexecute** ( [SQL_Anweisung](./stringexpressions.md) )\
**dbexecute** [Datenbanknummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md)\
**dbexecute** ( [Datenbanknummer](./integerexpressions.md) , [SQL_Anweisung](./stringexpressions.md) )

### Beschreibung

Führt die SQL-Anweisung aus dem Zeichenketten-Ausdruck auf der geöffneten SQLite-Datenbankdatei aus. Diese Anweisung erzeugt keine Datensatzgruppe.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [DBOpen](./dbopen.md).

### Berechtigungen

Gewöhnliches SQL wird unverändert an die Datenbank weitergegeben. Zwei Anweisungen
nennen eine eigene Datei und werden vor der Ausführung geprüft: `ATTACH DATABASE`,
das eine zweite Datenbankdatei öffnet, und `VACUUM INTO`, das eine Kopie der
Datenbank in eine neue Datei schreibt. Eine Datei im eigenen Ordner des Programms
wird ohne Rückfrage verwendet; bei einer Datei an anderer Stelle wird der Benutzer
um Erlaubnis gefragt.

`ATTACH DATABASE ':memory:'` braucht keine Datei und ist immer erlaubt. Ein Name,
der als `file:`-URI geschrieben ist oder von einem Ausdruck zusammengesetzt wird,
statt als Text dazustehen, wird von vornherein abgelehnt, weil sich nicht wissen
lässt, was er öffnen würde, bevor die Anweisung läuft. Siehe
[Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpen](./dbopen.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
