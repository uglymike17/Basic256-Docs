---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Instrução)

### Formato

**arrayadd** [variável](./variables.md) , [expressão](./expressions.md)\
**arrayadd** [variável](./variables.md) , [expressão](./expressions.md) , [expressão](./expressions.md) ...\
**arrayadd** [variável](./variables.md) , [array](./arrays.md)

O array também pode ser escrito como [variável](./variables.md)\[\].

### Descrição

Acrescenta valores ao fim de um array, tornando-o maior. Tudo o que já estava no array fica onde estava.

- **Dois ou mais valores** são acrescentados como uma nova linha no fundo de um array bidimensional. Tem de haver tantos valores quantas as colunas do array.
- **Um valor** acrescentado a um array unidimensional torna-o um elemento mais comprido, por isso uma lista pode crescer um item de cada vez.
- **Um array** pode ser dado em vez dos valores. Um array unidimensional é usado como uma linha de valores, por isso `arrayadd points, {x, y}` faz o mesmo que `arrayadd points, x, y`. Num array bidimensional, todas as linhas são acrescentadas, umas a seguir às outras.

Se a variável ainda estiver vazia, ArrayAdd transforma-a num array com a forma daquilo que está a ser acrescentado. Assim, uma tabela ou uma lista pode ser construída dentro de um ciclo sem um [Dim](./dim.md) antes.

Um array unidimensional é guardado como um array bidimensional com uma linha. Por isso, acrescentar-lhe dois ou mais valores acrescenta uma segunda linha, que tem de ter exatamente o comprimento da lista: `arrayadd a, 3, 4` transforma `{1, 2}` num array de 2 por 2. Para alongar uma lista com vários elementos, acrescente-os um de cada vez.

#### Erros

Uma linha com um número de valores diferente do número de colunas do array provoca o erro 14 (ERROR_ARRAYNITEMS), e o array fica como estava. Acrescentar a um [Map](./map.md), ou a uma variável que contém um único valor em vez de um array, provoca o erro 84 (ERROR_EXPECTEDARRAY). Ambos podem ser apanhados com [Try](./try.md) ou [OnError](./onerror.md).

### Exemplo

    # uma tabela de pontos, construída uma linha de cada vez
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # uma lista, um elemento de cada vez
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "error " + lasterror
    end try

vai mostrar

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    error 14

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3.1 | Novo nesta versão |
