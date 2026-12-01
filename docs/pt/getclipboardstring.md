---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Função)

### Formato

**GetClipboardString** ( )

devolve [string](./stringexpressions.md)

### Descrição

Devolve a string que está na área de transferência do sistema. Se não houver uma string na área de transferência, devolve uma string vazia ’’.

### Exemplo

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### Ver também

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.8 | Novo nesta versão |
