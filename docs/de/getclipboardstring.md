---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Funktion)

### Format

**GetClipboardString** ( )

gibt [Zeichenkette](./stringexpressions.md) zurück

### Beschreibung

Gibt die Zeichenkette in der Zwischenablage des Systems zurück. Liegt keine Zeichenkette in der Zwischenablage, wird eine leere Zeichenkette ’’ zurückgegeben.

### Beispiel

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### Siehe auch

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Versionsgeschichte

|         |                |
|---------|----------------|
| 2.0.0.8 | Neu in dieser Version |
