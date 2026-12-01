---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (Funktion)

### Format

**netread**\
**netread** ( )\
**netread** ( [Netzwerk_Socketnummer](./integerexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Liest Daten von der angegebenen Netzwerkverbindung und gibt sie als Zeichenkette zurück. Die Funktion wartet, bis Daten empfangen werden. Wird keine [Netzwerk_Socketnummer](./integerexpressions.md) angegeben, wird die Socketnummer null (0) verwendet.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [NetConnect](./netconnect.md).

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.31 | Neu in dieser Version |
