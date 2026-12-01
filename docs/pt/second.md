---
title: "Second"
sidebar_label: "Second"
---

## Second (Função)

### Formato

**second**\
**second** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o segundo do minuto atual (0-59) do relógio do sistema.

### Exemplo

    # mostrar a data de forma legível
    dim months$(12)
    months$ = {"January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"}
    print year + "-" + months$[month] + "-" + right("0" + day, 2)
    # mostrar a hora de forma bonita
    h = hour
    if h > 12 then
    h = h - 12
    ampm$ = "PM"
    else
    ampm$ = "AM"
    end if
    if h = 0 then h = 12
    print  right("0" + h, 2) + "-" + right("0" + minute, 2) + "-" + right("0" + second, 2) + " " + ampm$

vai mostrar algo como

    2010-July-15
    10-00-02 PM

### Ver também

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Histórico

|       |                |
|-------|----------------|
| 0.9.4 | Novo nesta versão |
