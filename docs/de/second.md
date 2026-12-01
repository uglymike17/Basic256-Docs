---
title: "Second"
sidebar_label: "Second"
---

## Second (Funktion)

### Format

**second**\
**second** ( )

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die aktuelle Sekunde der laufenden Minute (0–59) laut Systemuhr zurück.

### Beispiel

    # ein schönes Datum anzeigen
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # eine hübsche Uhrzeit anzeigen
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

gibt etwa Folgendes aus\

    2010-July-15
    10-00-02 PM

### Siehe auch

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Versionsgeschichte

|       |                |
|-------|----------------|
| 0.9.4 | Neu in dieser Version |
