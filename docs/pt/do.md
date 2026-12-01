---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (Instrução)

### Formato

**do**\
(tab)[instrução(ões)](./programsyntax.md)\
**until** [expressão_booleana](./booleanexpressions.md)

### Descrição

Executa as [instruções](./programsyntax.md) dentro do ciclo do até a [expressão_booleana](./booleanexpressions.md) ser verdadeira. Do / Until executa as instruções uma ou mais vezes. O teste é feito depois de cada execução do código do ciclo.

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

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|        |                |
|--------|----------------|
| 0.9.4g | Novo nesta versão |
