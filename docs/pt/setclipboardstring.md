---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Instrução)

### Formato

**SetClipboardString** ( [string](./stringexpressions.md) )

### Descrição

Copia a string para a área de transferência do sistema.

### Exemplo

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### Ver também

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.8 | Novo nesta versão |
