---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Функция)

### Формат

**GetClipboardString** ( )

возвращает [строку](./stringexpressions.md)

### Описание

Возвращает строку из системного буфера обмена. Если в буфере обмена нет строки, возвращается пустая строка ’’.

### Пример

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### См. также

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.8 | Новое в этой версии |
