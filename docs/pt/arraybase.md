---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Instrução)

### Formato

**arraybase** [0 ou 1](./integerexpressions.md)\
**array base** [0 ou 1](./integerexpressions.md)

### Descrição

Por predefinição, os valores de um array são indexados com um inteiro de 0 até ao comprimento do array menos um. Este comportamento pode ser alterado com a instrução arraybase. Pode indicar zero (indexação predefinida) ou 1, para uma indexação que começa em 1 e vai até ao comprimento do array.

### Exemplo

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Função)

### Formato

**getarraybase**\
**getarraybase** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve a base de arrays em vigor — 0 ou 1 — tal como definida pela instrução [ArrayBase](./arraybase.md). A predefinição é 0.

É útil numa [Function](./function.md), [Subroutine](./subroutine.md) ou num [módulo](./modules.md) que tem de indexar arrays corretamente, seja qual for a base escolhida pelo programa que a chama.

### Exemplo

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

vai mostrar

    indexing starts at 0
    indexing starts at 1

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.0 | Novo nesta versão |
