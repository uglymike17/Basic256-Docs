---
title: "Netlisten"
sidebar_label: "Netlisten"
---

## NetListen (Anweisung)

### Format

**netlisten** *Portnummer*\
**netlisten** ( *Portnummer*)\
**netlisten** [Netzwerk_Socketnummer](./integerexpressions.md), *Portnummer*\
**netlisten** ( [Netzwerk_Socketnummer](./integerexpressions.md), *Portnummer*)

### Beschreibung

Öffnet eine Netzwerkverbindung (als Server) auf einem bestimmten Port und wartet, bis sich ein anderes Programm verbindet. Wird keine [Netzwerk_Socketnummer](./integerexpressions.md) angegeben, wird die Socketnummer null (0) verwendet.

### Beispiel

Siehe das Anwendungsbeispiel auf der Seite [NetConnect](./netconnect.md).

### Berechtigungen

Netlisten nimmt nur Verbindungen von Programmen an, die auf demselben Computer
laufen. Das ist genau das, was zwei Programme brauchen, die zusammen geschrieben
und ausprobiert werden, und es verhindert, dass ein Programm von außen einen Weg
in den Rechner öffnet.

Um Verbindungen von anderen Rechnern anzunehmen – zum Beispiel wenn zwei Computer
in einem Klassenzimmer miteinander reden sollen –, kreuze auf der Registerkarte
„Erweitert“ der Einstellungen *NETLISTEN nimmt Verbindungen von anderen Rechnern an* an.

### Siehe auch

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.31 | Neu in dieser Version |
