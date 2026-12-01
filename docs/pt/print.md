---
title: "Print"
sidebar_label: "Print"
---

## Print (Instrução)

### Formato

**print** [expressão](./expressions.md) \[ ; \]\
**?** [expressão](./expressions.md) \[ ; \]\
**print** [expressão](./expressions.md) ,[expressão](./expressions.md)…\
**?** [expressão](./expressions.md) ,[expressão](./expressions.md)…

### Descrição

Escreve texto na área de texto e acrescenta uma mudança de linha. Se numa mesma instrução print houver várias expressões separadas por vírgulas, estas são mostradas em colunas de 14 caracteres de largura, alinhadas à esquerda.

Se o ponto e vírgula opcional for posto no fim da instrução, não é acrescentada a mudança de linha. Só é possível suprimir a mudança de linha num print com uma única expressão.

### Exemplo

    print "all one"
    ? "some";
    print "more"
    for t = 1 to 10
        ? t, t*2
    next t

vai mostrar:

    all one
    somemore
    1             2
    2             4
    3             6
    4             8
    5             10
    6             12
    7             14
    8             16
    9             18
    10            20

### Ver também

[?](./print.md), [Cls](./cls.md), [Print](./print.md)

### Histórico

|       |                                                       |
|-------|-------------------------------------------------------|
| 2.0.0 | Acrescentada a saída em colunas (vírgula) e o atalho “?” |
