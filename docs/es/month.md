---
title: "Month"
sidebar_label: "Month"
---

## Month (Función)

### Formato

**month**\
**month** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el mes según el reloj del sistema. Enero es 0, febrero es 1… diciembre es 11.

### Ejemplo

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

el día de Año Nuevo mostrará

    1-Jan-2010

### Véase también

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Historial

|       |                        |
|-------|------------------------|
| 0.9.4 | Nuevo en esta versión  |
