---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (Función)

### Formato

**GetClipboardString** ( )

devuelve [cadena](./stringexpressions.md)

### Descripción

Devuelve la cadena que hay en el portapapeles del sistema. Si en el portapapeles no hay una cadena, devuelve una cadena vacía ’’.

### Ejemplo

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### Véase también

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Historial

|         |                        |
|---------|------------------------|
| 2.0.0.8 | Nuevo en esta versión  |
