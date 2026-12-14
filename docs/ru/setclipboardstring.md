---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Оператор)

### Формат

**SetClipboardString** ( [строка](./stringexpressions.md) )

### Описание

Копирует строку в системный буфер обмена.

### Пример

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### См. также

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.8 | Новое в этой версии |
