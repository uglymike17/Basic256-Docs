---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Funktion)

### Format

**prompt** ( [Eingabeaufforderung](./expressions.md) )\
**prompt** ( [Eingabeaufforderung](./expressions.md) , *Vorgabe_Ausdruck*)

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Diese Funktion zeigt ein Meldungsfenster mit einem Eingabefeld an und gibt als Zeichenkette zurück, was der Benutzer in das Feld getippt hat. Mit einem zweiten Zeichenketten-Argument kannst du den Vorgabewert festlegen.

### Beispiel

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

zeigt\
![Prompt](@site/static/img/wiki/prompt.png)

### Siehe auch

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Versionsgeschichte

|          |                 |
|----------|-----------------|
| 0.9.9.42 | Anweisung hinzugefügt |
