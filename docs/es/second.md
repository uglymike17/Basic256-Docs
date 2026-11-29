---
title: "Second"
sidebar_label: "Second"
---

## Second (Función)

### Formato

**second**\
**second** ( )

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve el segundo del minuto actual (0-59) según el reloj del sistema.

### Ejemplo

    # mostrar la fecha de forma bonita
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # mostrar la hora de forma bonita
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

Mostrará algo parecido a:\

    2010-July-15
    10-00-02 PM

### Véase también

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Historial

|       |                        |
|-------|------------------------|
| 0.9.4 | Nuevo en esta versión  |
