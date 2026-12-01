---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Istruzione)

### Formato

**SetClipboardString** ( [stringa](./stringexpressions.md) )

### Descrizione

Copia la stringa negli appunti di sistema.

### Esempio

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### Vedi anche

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.8 | Nuovo in questa versione |
