---
title: "While"
sidebar_label: "While"
---

## While / End While (Instrução)

### Formato

**while** [expressão_booleana](./booleanexpressions.md)\
(tab)[instrução(ões)](./programsyntax.md)\
**end while**

### Descrição

Executa as [instruções](./programsyntax.md) dentro do ciclo while até a [expressão_booleana](./booleanexpressions.md) ser falsa. While / End While executa as instruções zero ou mais vezes. O teste é feito antes de o código do ciclo ser executado.

### Exemplo

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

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
