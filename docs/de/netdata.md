---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (Funktion)

### Format

**netdata**\
**netdata** ( )\
**netdata** ( [Netzwerk_Socketnummer](./integerexpressions.md) )

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Gibt wahr zurück, wenn Daten darauf warten, mit der Funktion [NetRead](./netread.md) gelesen zu werden, sonst falsch. Wird keine [Netzwerk_Socketnummer](./integerexpressions.md) angegeben, wird die Socketnummer null (0) verwendet.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [NetConnect](./netconnect.md).

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.31 | Neu in dieser Version |
