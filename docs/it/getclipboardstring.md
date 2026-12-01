---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Funzione)

### Formato

**GetClipboardString** ( )

restituisce [stringa](./stringexpressions.md)

### Descrizione

Restituisce la stringa presente negli appunti di sistema. Se negli appunti non c'è una stringa, restituisce una stringa vuota ’’.

### Esempio

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### Vedi anche

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.8 | Nuovo in questa versione |
