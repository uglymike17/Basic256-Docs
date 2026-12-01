---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (Funzione)

### Formato

**confirm** ( [messaggio](./expressions.md) )\
**confirm** ( [messaggio](./expressions.md), [espressione_booleana](./booleanexpressions.md))

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Questa funzione mostra una finestra di messaggio con i pulsanti “Sì” e “No”. Viene restituito vero quando l'utente sceglie “Sì” e falso quando sceglie “No”. Puoi impostare il pulsante predefinito con un secondo argomento true o false.

### Esempio

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

disegna\
![Confirm](@site/static/img/wiki/confirm.png)

### Vedi anche

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.42 | Nuovo in questa versione |
