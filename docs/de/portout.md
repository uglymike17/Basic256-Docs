---
title: "Portout"
sidebar_label: "Portout"
---

## PortOut (Anweisung)

### Format

**portout** *E/A-Portnummer*, [Ganzzahl_Ausdruck](./integerexpressions.md)
**portout** ( *E/A-Portnummer*, [Ganzzahl_Ausdruck](./integerexpressions.md) )

### Beschreibung

Schreibt einen Wert (0–255) auf einen E/A-Port des Systems.

Das Lesen und Schreiben von E/A-Ports des Systems kann gefährlich sein und unvorhersehbare Folgen haben. Diese Anweisung kann wegen möglicher Sicherheitsprobleme gesperrt sein. Ob sie verfügbar ist, lässt sich in der Entwicklungsumgebung im Menü Bearbeiten\>Einstellungen festlegen.

Nur in der Windows-Version verfügbar. Seit Version 2.0.0 ist sie standardmäßig abgeschaltet. Wenn du diese Funktion brauchst, kannst du die Bibliotheken inpout32.dll von <http://www.highrez.co.uk/Downloads/InpOut32/> installieren und BASIC-256 aus dem Quellcode übersetzen.

### Beispiel

    for y = 0 to 255
       portout 0x378,y
       print y + " " + portin(0x379)
       pause .1
    next

gibt die Zahlen 0–255 auf der üblichen ersten Druckerschnittstelle aus und zeigt jeweils den Wert des Statusregisters an.

### Siehe auch

[PortIn](./portin.md), [PortOut](./portout.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.41 | Neu in dieser Version |
