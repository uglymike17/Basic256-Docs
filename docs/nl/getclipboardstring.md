---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Functie)

### Formaat

**GetClipboardString** ( )

geeft [tekst](./stringexpressions.md) terug

### Beschrijving

Geeft de string terug die op het klembord van het systeem staat. Staat er geen string op het klembord, dan krijg je een lege string ’’ terug.

### Voorbeeld

    a = GetClipboardString()
    print("het klembord bevat '"; a; "'")

### Zie ook

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.8 | Nieuw in deze versie |
