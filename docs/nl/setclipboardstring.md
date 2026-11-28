---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Opdracht)

### Formaat

**SetClipboardString** ( [tekst](./stringexpressions.md) )

### Beschrijving

Kopieert de string naar het klembord van het systeem.

### Voorbeeld

    password = "kjjhJHK678."
    setclipboardstring password
    print "plak nu het wachtwoord"
    pause 10
    setclipboardstring ""
    print "klembord gewist"

### Zie ook

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.8 | Nieuw in deze versie |
