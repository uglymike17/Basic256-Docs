---
title: "Freenet"
sidebar_label: "Freenet"
---

## FreeNet (Funktion)

### Format

**freenet**\
**freenet** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

In BASIC256 können mehrere Netzwerkverbindungen gleichzeitig geöffnet sein. Die Funktion **freenet** gibt eine freie [Netzwerk_Socketnummer](./integerexpressions.md) zurück, die du in deiner nächsten [NetConnect](./netconnect.md)-Anweisung verwenden kannst. Wird eine Verbindung geschlossen, gibt **freenet** diese [Netzwerk_Socketnummer](./integerexpressions.md) wieder in die Liste der verfügbaren Verbindungsnummern zurück und kann sie erneut vergeben.

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

0.9.9.17 – Neu\
