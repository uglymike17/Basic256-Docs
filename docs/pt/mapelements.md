---
title: "Elementos de maps"
sidebar_label: "Elementos de maps"
---

## Elementos de maps

### Formato

**map** \[ [chave](./stringexpressions.md) \]

### Descrição

Depois de indicar que uma variável é um map, com a instrução [Map](./map.md), pode atribuir e ler valores do map usando parênteses retos com a chave.

As chaves devem ser valores/expressões string. Se usar um inteiro ou um decimal como chave, este é convertido numa string. As chaves distinguem maiúsculas de minúsculas: "Ann" e "ann" são duas chaves diferentes.

Ler uma chave que não está no map dá o erro 126, "Map key has not been assigned a value", tal como ler uma variável a que nunca foi atribuído um valor (a forma como é comunicado segue a preferência “Tratamento de variáveis não atribuídas na execução”). Para saber se uma chave existe, use **in**: *chave* **in** *map* é verdadeiro quando o map tem essa chave e falso quando não tem, e nunca para o programa. [Assigned](./assigned.md) dá a mesma resposta.

### Exemplo

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob is not in the map"
    end if
    print "Ann" in ages

mostra

    Bob is not in the map
    1

Antes do BASIC256 2.3.2, **in** e **assigned** também provocavam o erro 126 para uma chave inexistente.

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
