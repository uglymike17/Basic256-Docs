---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Funzione)

### Formato

**keypressed** ( [espressione](./expressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md) o [espressione_intera](./integerexpressions.md)

### Descrizione

La funzione KeyPressed restituisce vero o falso a seconda che un tasto sia premuto in quel momento, oppure restituisce il numero di tasti premuti in quel momento. A differenza della funzione [key](./key.md), che svuota il buffer della tastiera, KeyPressed non lo svuota. Questo permette di creare giochi molto più reattivi e altri usi della tastiera.

Vedi la funzione [key](./key.md) per un elenco dei codici dei tasti più comuni, oppure vedi [qui](https://doc.qt.io/qt-6/qt.html#Key-enum) l'elenco completo dei codici.

### Esempio

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "use arrows to move the ball, space to exit"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # mantiene x e y entro i limiti 0-300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # disegna la palla
       clg
       circle x,y,10
       refresh
    end while

### Vedi anche

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Cronologia

|            |                |
|------------|----------------|
| 1.99.99.26 | Nuovo in questa versione |
