---
title: "Month"
sidebar_label: "Month"
---

## Month (Funzione)

### Formato

**month**\
**month** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce il mese dell'orologio di sistema. Gennaio è 0, febbraio è 1… dicembre è 11.

### Esempio

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

a Capodanno visualizzerà

    1-Jan-2010

### Vedi anche

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Cronologia

|       |                |
|-------|----------------|
| 0.9.4 | Nuovo in questa versione |
