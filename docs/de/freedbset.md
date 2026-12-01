---
title: "Freedbset"
sidebar_label: "Freedbset"
---

## FreeDBSet (Funktion)

### Format

**freedbset** ( [Datenbanknummer](./integerexpressions.md) )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

In BASIC256 können mehrere Datenbanken mit mehreren Ergebnismengen gleichzeitig geöffnet sein. Die Funktion **freedbset** gibt für eine offene Datenbankverbindung eine freie [Datensatzgruppennummer](./integerexpressions.md) zurück, die du in deiner nächsten [DBOpenSet](./dbopenset.md)-Anweisung verwenden kannst. Wird eine Datensatzgruppe geschlossen, gibt **freedbset** ihre Nummer wieder in die Liste der verfügbaren Nummern zurück und kann sie erneut vergeben.

### Siehe auch

[DBCloseSet](./dbcloseset.md), [DBOpenSet](./dbopenset.md), [FreeDB](./freedb.md), [FreeFile](./freefile.md), [FreeNet](./freenet.md)

### Versionsgeschichte

|          |     |
|----------|-----|
| 0.9.9.17 | Neu |
