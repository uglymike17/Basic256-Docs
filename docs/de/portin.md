---
title: "Portin"
sidebar_label: "Portin"
---

## PortIn (Funktion)

### Format

**portin** ( *E/A-Portnummer* )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Liest einen E/A-Port des Systems und gibt den Wert (0–255) zurück.

Das Lesen und Schreiben von E/A-Ports des Systems kann gefährlich sein und unvorhersehbare Folgen haben. Diese Anweisung kann wegen möglicher Sicherheitsprobleme gesperrt sein. Ob sie verfügbar ist, lässt sich in der Entwicklungsumgebung im Menü Bearbeiten\>Einstellungen festlegen.

Nur in der Windows-Version verfügbar. Seit Version 2.0.0 ist sie standardmäßig abgeschaltet. Wenn du diese Funktion brauchst, kannst du die Bibliotheken inpout32.dll von <http://www.highrez.co.uk/Downloads/InpOut32/> installieren und BASIC-256 aus dem Quellcode übersetzen.

### Beispiel

Siehe das Beispiel auf der Seite [PortOut](./portout.md).

### Siehe auch

[PortIn](./portin.md), [PortOut](./portout.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.41 | Neu in dieser Version |
