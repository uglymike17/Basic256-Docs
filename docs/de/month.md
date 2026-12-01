---
title: "Month"
sidebar_label: "Month"
---

## Month (Funktion)

### Format

**month**\
**month** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt den aktuellen Monat laut Systemuhr zurück. Januar ist 0, Februar ist 1 … Dezember ist 11.

### Beispiel

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

zeigt an Neujahr

    1-Jan-2010

### Siehe auch

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 0.9.4 | Neu in dieser Version |
