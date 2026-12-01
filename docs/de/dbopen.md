---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (Anweisung)

### Format

**dbopen** [Dateiname](./stringexpressions.md)\
**dbopen** ( [Dateiname](./stringexpressions.md) )\
**dbopen** [Datenbanknummer](./integerexpressions.md) , [Dateiname](./stringexpressions.md)\
**dbopen** ( [Datenbanknummer](./integerexpressions.md) , [Dateiname](./stringexpressions.md) )

### Beschreibung

Öffnet eine SQLite-Datenbankdatei. Gibt es die Datei nicht, wird sie angelegt. Ein Programm kann bis zu acht Datenbankverbindungen gleichzeitig haben. Wird keine Datenbanknummer angegeben, wird Verbindung 0 verwendet.

### Beispiel

    #Datenbank foo - eine Datenbank anlegen, eine Tabelle füllen, eine Datensatzgruppe öffnen und Daten aus der Tabelle lesen.

    # eine neue Datenbankdatei anlegen oder öffnen
    dbopen "dbtest.sqlite3"

    # alte Tabelle foo löschen - Fehler abfangen, falls die Datenbank neu ist
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # anlegen und füllen
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # eine Datensatzgruppe öffnen und die Datenzeilen durchlaufen
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # alles abschließen
    dbclose
    end

    errortrap:
    # Fehler hinnehmen - nichts anzeigen - mit der nächsten Anweisung weitermachen
    return

zeigt

    1one3.14
    3three9.43
    2two6.28

### Berechtigungen

Die Datenbankdatei wird geprüft. Eine Datenbank im eigenen Ordner des Programms oder
darunter wird ohne Rückfrage geöffnet; bei einer Datenbank an anderer Stelle auf dem
Computer wird der Benutzer um Erlaubnis gefragt, und lehnt er ab, scheitert die
Anweisung mit `ERROR_PERMISSION`.

Das Öffnen einer Datenbank gibt einem Programm darüber keinen freien Zugriff auf die
Festplatte: Die Datei, die eine an [DbExecute](./dbexecute.md) übergebene Anweisung
`ATTACH DATABASE` oder `VACUUM INTO` nennt, wird genauso geprüft. Siehe
[Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[DBClose](./dbclose.md), [DBCloseSet](./dbcloseset.md), [DBExecute](./dbexecute.md), [DBFloat](./dbfloat.md), [DBInt](./dbint.md), [DBNull](./dbnull.md), [DBOpenSet](./dbopenset.md), [DBRow](./dbrow.md), [DBString](./dbstring.md)

### Externe Links

Mehr über Datenbanken im Allgemeinen und SQLite im Besonderen findest du auf der [SQLite-Homepage](http://sqlite.org) und bei [SQL in der Wikipedia](https://de.wikipedia.org/wiki/SQL).

### Versionsgeschichte

|          |                                                     |
|----------|-----------------------------------------------------|
| 0.9.6y   | Neu in dieser Version                               |
| 0.9.9.19 | Bis zu 8 Datenbankverbindungen möglich              |
