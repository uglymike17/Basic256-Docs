---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (Funzione)

### Formato

**prompt** ( [messaggio](./expressions.md) )\
**prompt** ( [messaggio](./expressions.md) , *espressione_predefinita*)

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Questa funzione mostra una finestra di messaggio con una casella di inserimento e restituisce come stringa ciò che l'utente ha scritto nella casella. Puoi impostare il valore predefinito con un secondo argomento stringa.

### Esempio

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

disegna\
![Prompt](@site/static/img/wiki/prompt.png)

### Vedi anche

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Cronologia

|          |                 |
|----------|-----------------|
| 0.9.9.42 | Aggiunta l’istruzione |
