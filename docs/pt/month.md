---
title: "Month"
sidebar_label: "Month"
---

## Month (Função)

### Formato

**month**\
**month** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve o mês do relógio do sistema. Janeiro é 0, fevereiro é 1… dezembro é 11.

### Exemplo

    cls
    dim n$(12)
    n$ = {"Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"}
    print day + "-" + n$[month] + "-" + year

no dia de Ano Novo vai mostrar

    1-Jan-2010

### Ver também

[Day](./day.md), [Hour](./hour.md), [Minute](./minute.md), [Month](./month.md), [Msec](./msec.md), [Second](./second.md), [Year](./year.md)

### Histórico

|       |                |
|-------|----------------|
| 0.9.4 | Novo nesta versão |
