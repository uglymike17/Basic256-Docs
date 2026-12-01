---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Anweisung)

### Format

**SetClipboardString** ( [Zeichenkette](./stringexpressions.md) )

### Beschreibung

Kopiert die Zeichenkette in die Zwischenablage des Systems.

### Beispiel

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### Siehe auch

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.8 | Neu in dieser Version |
