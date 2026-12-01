---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### Formato

**do**\
[instrução(ões)](./programsyntax.md)\
**until** *expressão_booleana*

### Descrição

Executa as [instruções](./programsyntax.md) dentro do ciclo do enquanto a *expressão_booleana* for falsa. Do / Until executa as instruções uma ou mais vezes. O teste é feito depois de cada execução do código do ciclo.

### Exemplo

    t = 1
    do
      print t
      t = t + 1
    until t > 5

vai mostrar

    1
    2
    3
    4
    5

### Ver também

[For / Next](./fornext.md), [While / End While](./while.md)

### Novo na versão

0.9.4g
