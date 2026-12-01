---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Anweisung)

### Format

**setsetting** [Programmname](./stringexpressions.md), [Einstellungsschlüssel](./stringexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md)\
**setsetting** ( [Programmname](./stringexpressions.md), [Einstellungsschlüssel](./stringexpressions.md), [Zeichenketten_Ausdruck](./stringexpressions.md) )

### Beschreibung

Speichert einen [Zeichenketten_Ausdruck](./stringexpressions.md) in der Registrierung des Systems (oder einem anderen dauerhaften Speicher). [Programmname](./stringexpressions.md) und [Einstellungsschlüssel](./stringexpressions.md) dienen dazu, die Einstellungen einzuordnen und sicherzustellen, dass sie bei Bedarf gefunden und nicht versehentlich von einem anderen Programm geändert werden.

Der gespeicherte Wert steht auch anderen BASIC-256-Programmen zur Verfügung und sollte lange erhalten bleiben.

Diese Anweisung kann wegen möglicher Sicherheitsprobleme gesperrt sein. Ob sie verfügbar ist, lässt sich in der Entwicklungsumgebung im Menü Bearbeiten\>Einstellungen festlegen.

### Beispiel

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

gibt aus

    value of setting

### Siehe auch

[GetSetting](./getsetting.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.38 | Neu in dieser Version |
