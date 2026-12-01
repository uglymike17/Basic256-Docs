---
title: "Netwrite"
sidebar_label: "Netwrite"
---

## NetWrite (Anweisung)

### Format

**netwrite** [Zeichenketten_Ausdruck](./stringexpressions.md)\
**netwrite** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )\
**netwrite** [Netzwerk_Socketnummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md)\
**netwrite** ( [Netzwerk_Socketnummer](./integerexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Schickt eine Zeichenkette über die angegebene offene Netzwerkverbindung. Wird keine [Netzwerk_Socketnummer](./integerexpressions.md) angegeben, wird die Socketnummer null (0) verwendet.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [NetConnect](./netconnect.md).

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.31 | Neu in dieser Version |
