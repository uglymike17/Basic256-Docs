---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Functie)

### Formaat

**confirm** ( [vraag](./expressions.md) )\
**confirm** ( [vraag](./expressions.md), [booleaanse_uitdrukking](./booleanexpressions.md))

geeft [booleaanse_uitdrukking](./booleanexpressions.md) terug

### Beschrijving

Deze functie toont een berichtvenster met de knoppen “Ja” en “Nee”. Kiest de gebruiker “Ja”, dan krijg je waar (true) terug; kiest hij “Nee”, dan krijg je onwaar (false). Met een tweede argument (true of false) kan je de standaardknop instellen.

### Voorbeeld

    ans = confirm("Wil je verder gaan?")
    if ans then
       print "we gaan verder"
    else
       print "alles stoppen"
       end
    end if

tekent\
![Confirm](@site/static/img/wiki/confirm.png)

### Zie ook

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.42 | Nieuw in deze versie |
