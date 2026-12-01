---
title: "For"
sidebar_label: "For"
---

## For / Next (Instrução)

### Formato

**for** [variável](./variables.md) = [expressão_inicial](./numericexpressions.md) **to** [expressão_final](./numericexpressions.md) \[ **step** [expressão_passo](./numericexpressions.md) \]\
(tab)[instrução(ões)](./programsyntax.md)\
**next** [variável](./variables.md)

### Descrição

Os comandos FOR e NEXT usam-se em conjunto para executar um comando ou um grupo de comandos um certo número de vezes. Quando o comando FOR é encontrado pela primeira vez, a variável recebe o valor da [expressão_inicial](./numericexpressions.md).\
Depois de cada comando NEXT, a variável é aumentada de 1 (a predefinição), ou da [expressão_passo](./numericexpressions.md) se for usado o STEP opcional, até a variável ser maior do que a [expressão_final](./numericexpressions.md), para passos positivos, ou menor do que a [expressão_final](./numericexpressions.md), para passos negativos.

### Exemplo

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

mostra

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### Ver também

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Histórico

|         |                                            |
|---------|--------------------------------------------|
| 2.0.0.0 | A variável na instrução Next passou a ser opcional |
