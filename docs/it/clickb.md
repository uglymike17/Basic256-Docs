---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (Funzione)

### Formato

**clickb**\
**clickb** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce i pulsanti del mouse che l'utente ha cliccato l'ultima volta (se il puntatore era sopra la finestra grafica). Restituisce 0 se non è stato registrato nessun clic.

| Valori restituiti       |        |
|-------------------------|--------|
| Costante                | Valore |
| MOUSEBUTTON_NONE        | 0      |
| MOUSEBUTTON_LEFT        | 1      |
| MOUSEBUTTON_RIGHT       | 2      |
| MOUSEBUTTON_CENTER      | 4      |
| MOUSEBUTTON_DOUBLECLICK | 32     |

### Esempio

    # cancella un eventuale clic precedente
    clickclear
    # aspetta che l'utente clicchi con il mouse
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # mostra dove l'utente ha cliccato
    print "The user clicked at (" + clickx + "," + clicky + ")"

### Vedi anche

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### Cronologia

|            |                       |
|------------|-----------------------|
| 0.9.4d | Nuovo in questa versione |
| 1.99.99.58 | Aggiunte le costanti con nome |
