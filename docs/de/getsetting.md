---
title: "Getsetting"
sidebar_label: "Getsetting"
---

## GetSetting (Funktion)

### Format

**getsetting** ( [Programmname](./stringexpressions.md), [Einstellungsschlüssel](./stringexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Liest eine Einstellung aus der Registrierung des Systems (oder einem anderen dauerhaften Speicher). Diese Funktion braucht [Programmname](./stringexpressions.md) und [Einstellungsschlüssel](./stringexpressions.md), um auf eine früher gespeicherte Einstellung zuzugreifen. Wurde die gewünschte Einstellung noch nie gesetzt, wird die leere Zeichenkette „“ zurückgegeben.

Der gespeicherte Wert steht auch anderen BASIC-256-Programmen zur Verfügung und sollte lange erhalten bleiben.

Diese Anweisung kann wegen möglicher Sicherheitsprobleme gesperrt sein. Ob sie verfügbar ist, lässt sich in der Entwicklungsumgebung im Menü Bearbeiten\>Einstellungen festlegen.

### Beispiel

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

gibt aus

    value of setting

### Siehe auch

[SetSetting](./setsetting.md)

### Neu in Version

0.9.6.38
