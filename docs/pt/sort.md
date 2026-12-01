---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Instrução)

### Formato

#### Ordenar um array unidimensional

**sort** [variável](./variables.md)\
**sort** [variável](./variables.md) , *opções*

#### Ordenar as linhas de um array bidimensional

**sort** [variável](./variables.md) , [coluna](./integerexpressions.md)\
**sort** [variável](./variables.md) , [coluna](./integerexpressions.md) , *opções*

em que *opções* é uma ou mais de **ascending**, **descending** e **ignorecase**, separadas por vírgulas, por qualquer ordem. O array também pode ser escrito como [variável](./variables.md)\[\].

### Descrição

Ordena um array no próprio sítio: é o próprio array que fica por ordem, e nada é devolvido.

Num array unidimensional, os elementos são postos por ordem. Num array bidimensional, são as linhas que são postas por ordem, usando como chave os valores de uma coluna: cada linha muda de lugar inteira, por isso um registo guardado numa linha fica junto. A coluna conta-se a partir de [ArrayBase](./arraybase.md), como qualquer outro índice. Se não for indicada nenhuma coluna, é usada a primeira.

As opções são:

| Opção | Significado |
|--------|---------|
| **ascending** | Do mais pequeno para o maior. É a predefinição, por isso só precisa de ser escrita para tornar o programa mais fácil de ler. |
| **descending** | Do maior para o mais pequeno. |
| **ignorecase** | Compara strings sem ter em conta maiúsculas e minúsculas, por isso "apple" vem antes de "Banana". Sem esta opção, todas as maiúsculas vêm antes de todas as minúsculas. |

**ascending** e **descending** não podem ser dadas as duas, e nenhuma opção pode ser dada duas vezes; qualquer destes casos dá um erro quando o programa é compilado.

#### O que vem antes do quê

- Os números são comparados pelo seu valor, inteiros e decimais em conjunto.
- As strings são comparadas letra a letra. Uma string de algarismos como "10" continua a ser uma string, e não é comparada como o número 10.
- Todos os números vêm antes de todas as strings. Descending inverte isto, por isso as strings vêm primeiro.
- Os elementos sem valor, porque foram apagados com [Unassign](./unassign.md), vão sempre para o fim, seja ascending ou descending.

#### Ordenar por mais do que uma coluna

A ordenação é estável: as linhas com chaves iguais mantêm a ordem que tinham antes. Isto quer dizer que se pode ordenar uma tabela por duas colunas ordenando-a duas vezes, primeiro pela coluna menos importante e depois pela mais importante. No exemplo abaixo, os jogadores são ordenados pelo nome e depois pela pontuação, por isso os jogadores com a mesma pontuação aparecem por ordem de nome.

#### Erros

Ordenar um [Map](./map.md), ou uma variável que contém um único valor em vez de um array, provoca o erro 84 (ERROR_EXPECTEDARRAY). Uma coluna que não existe no array provoca o erro 15 (ERROR_ARRAYINDEX). Ambos podem ser apanhados com [Try](./try.md) ou [OnError](./onerror.md).

### Exemplo

    names = {"pear", "apple", "Fig", "banana"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # um array bidimensional: cada linha é um jogador e a sua pontuação
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # pontuação mais alta primeiro; jogadores com a mesma pontuação ficam por ordem de nome
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

vai mostrar

    Fig, apple, banana, pear
    apple, banana, Fig, pear
    pear, Fig, banana, apple
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Histórico

|         |                |
|---------|----------------|
| 2.3.0 | Novo nesta versão |
