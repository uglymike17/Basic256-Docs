---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Instrução)

### Formato

**assigned**([Variável](./variables.md))\
**assigned**([Variável_Array\[i](./arrayelements.md)\])\
**assigned**([Variável_Array\[linha, coluna](./arrayelements.md)\])\
**assigned**([Variável_Map\[chave](./mapelements.md)\])

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Devolve verdadeiro se a variável, o elemento do array ou o elemento do map já recebeu um valor, e falso se ainda não recebeu ou se [Unassign](./unassign.md) o apagou. Nunca para o programa, por isso é a forma de verificar uma variável antes de a ler. Num map, diz se a chave está no map, tal como [*chave* in *map*](./mapelements.md). Um elemento de um array criado com [Dim](./dim.md) tem valor atribuído, porque o DIM o preenche com 0.

### Exemplo

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

mostra

    1
    0
    1
    0
    1
    0

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.0 | Novo nesta versão |
| 2.3.2 | Uma chave que não está no map devolve false em vez de provocar o erro 126, "Map key has not been assigned a value" |
