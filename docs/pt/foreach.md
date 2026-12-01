---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Instrução)

### Formato

**for each** [variável](./variables.md) **in** [array](./arrays.md)\
(tab)[instrução(ões)](./programsyntax.md)\
**next** [variável](./variables.md)

**for each** [chave](./variables.md) **in** [map](./maps.md)\
(tab)[instrução(ões)](./programsyntax.md)\
**next** [variável](./variables.md)

**for each** [chave](./variables.md) **-\>** [valor](./variables.md) **in** [map](./maps.md)\
(tab)[instrução(ões)](./programsyntax.md)\
**next** [variável](./variables.md)

### Descrição

Os comandos FOREACH e NEXT servem para percorrer os elementos de uma lista, de um array ou de um map. Cada elemento é devolvido na variável.

Se o array for bidimensional, é percorrido pelas colunas da primeira linha, depois da segunda linha…

### Exemplo

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

mostra

    1
    2
    3
    4
    a
    b
    c

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.0 | Novo nesta versão |
