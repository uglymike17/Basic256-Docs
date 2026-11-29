---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (Instrucción)

### Formato

**SetClipboardString** ( [cadena](./stringexpressions.md) )

### Descripción

Copia la cadena al portapapeles del sistema.

### Ejemplo

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### Véase también

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.8 | Nuevo en esta versión  |
