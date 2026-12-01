---
title: "Freedb"
sidebar_label: "Freedb"
---

## FreeDB (Funktion)

### Format

**freedb**\
**freedb** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

In BASIC256 können mehrere Datenbanken gleichzeitig geöffnet sein. Die Funktion **freedb** gibt eine freie [Datenbanknummer](./integerexpressions.md) zurück, die du in deiner nächsten [DBOpen](./dbopen.md)-Anweisung verwenden kannst. Wird eine Datenbank geschlossen, gibt **freedb** ihre Nummer wieder in die Liste der verfügbaren Datenbanknummern zurück und kann sie erneut vergeben.

### Siehe auch

[DBClose](./dbclose.md), [DBOpen](./dbopen.md), [FreeDBSet](./freedbset.md), [FreeFile](./freefile.md), [FreeNet](./freenet.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.17 | Neu in dieser Version |
