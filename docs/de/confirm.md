---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Funktion)

### Format

**confirm** ( [Eingabeaufforderung](./expressions.md) )\
**confirm** ( [Eingabeaufforderung](./expressions.md), [boolescher_Ausdruck](./booleanexpressions.md))

gibt [boolescher_Ausdruck](./booleanexpressions.md) zurück

### Beschreibung

Diese Funktion zeigt ein Meldungsfenster mit den Schaltflächen „Ja“ und „Nein“ an. Wählt der Benutzer „Ja“, wird wahr zurückgegeben, bei „Nein“ falsch. Mit einem zweiten Argument true oder false kannst du die Standardschaltfläche festlegen.

### Beispiel

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

zeigt\
![Confirm](@site/static/img/wiki/confirm.png)

### Siehe auch

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.42 | Neu in dieser Version |
