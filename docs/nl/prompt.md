---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Functie)

### Formaat

**prompt** ( [vraag](./expressions.md) )\
**prompt** ( [vraag](./expressions.md) , *default_expr*)

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

Deze functie toont een berichtvenster met een invulvak en geeft als string terug wat de gebruiker in het vak getypt heeft. Met een tweede string kan je een standaardwaarde invullen.

### Voorbeeld

    a$ = prompt("In welke provincie woon je?","Utrecht")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

tekent\
![Prompt](@site/static/img/wiki/prompt.png)

### Zie ook

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Geschiedenis

|          |                     |
|----------|---------------------|
| 0.9.9.42 | opdracht toegevoegd |
