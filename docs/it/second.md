---
title: "Second"
sidebar_label: "Second"
---

## Second (Funzione)

### Formato

**second**\
**second** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce il secondo del minuto corrente (0-59) dell'orologio di sistema.

### Esempio

    # mostra la data in modo leggibile
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # mostra l'ora in modo carino
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

visualizzerà qualcosa come

    2010-July-15
    10-00-02 PM

### Vedi anche

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Cronologia

|       |                |
|-------|----------------|
| 0.9.4 | Nuovo in questa versione |
