---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (Funktion)

### Format

**clickb**\
**clickb** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Maustasten zurück, die der Benutzer zuletzt geklickt hat (wenn der Mauszeiger über der Grafikausgabe war). Gibt 0 zurück, wenn kein Klick erfasst wurde.

| Rückgabewerte           |       |
|-------------------------|-------|
| Konstante               | Wert  |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

### Beispiel

    # einen früheren Mausklick löschen
    clickclear
    # warten, bis der Benutzer mit der Maus klickt
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # zeigen, wo der Benutzer geklickt hat
    print "The user clicked at (" + clickx + "," + clicky + ")"

### Siehe auch

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.4d     | Neu in dieser Version            |
| 1.99.99.58 | Benannte Konstanten hinzugefügt  |
