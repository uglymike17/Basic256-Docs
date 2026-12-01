---
title: "Arrays"
sidebar_label: "Arrays"
---

## Arrays

Os arrays são criados com o comando [DIM](./dim.md) ou redimensionados com [REDIM](./redim.md). Podem guardar dados numéricos ou strings. Para aceder a um elemento de um array usam-se parênteses retos com a posição inteira do elemento, a contar de zero. Os arrays também podem ser dimensionados e acedidos com duas dimensões.\
O [comprimento dos arrays](./arraylength.md) também pode ser obtido com \[?\] \[?,\] e \[,?\] no fim da variável array.

Por predefinição, os arrays são indexados com um inteiro entre 0 e comprimento_do_array-1. Se quiser, pode mudar o índice numérico para o intervalo de 1 a comprimento_do_array com a instrução [ArrayBase](./arraybase.md).

### Atribuir valores a um array

Pode atribuir valores a um array de cinco maneiras:

1\. Usando a instrução [Dim](./dim.md) para reservar espaço para o array na memória do computador e depois atribuindo cada elemento um a um.

    dim a(10)
    for t = 0 to a[?]-1
        a[t] = t
    next t

2\. Usando uma [lista](./lists.md) para criar e atribuir um array.

    a = {{0,1,2},{3,4,5},{6,7,8}}

ou

    b[] = {1,2,3,4}

Uma lista pode ser escrita em várias linhas, uma linha do array por linha de código, e pode ter um [comentário](./rem.md) dentro das chavetas.

    a = {{0,1,2},   # a linha de cima
         {3,4,5},
         {6,7,8}}

3\. Usando a instrução [Dim](./dim.md) para copiar um array existente para outro array.

    a = {1,2,3,4}
    dim b = a[]

4\. Usando as funções [Explode](./explode.md) ou [Explodex](./explodex.md) para dividir uma string num array.

    a = explode("how now brown cow"," ")

5\. Usando o operador de atribuição [fill](./fill.md) (com ou sem [dim](./dim.md))

    dim c fill "stuff"
    dim e[] fill 0
    b fill ""
    a[] fill -1

### Aritmética de matrizes

Um array bidimensional pode ser lido como uma matriz de linhas por colunas, e as instruções [Mat](./mat.md) somam, subtraem, multiplicam, transpõem e invertem arrays inteiros numa só instrução.

### Passar arrays de dados a funções e instruções da linguagem

Ao passar um array de dados, por exemplo à instrução [sound](./sound.md), pode pôr um par de parênteses retos vazio \[\] depois do nome da variável. Isto foi acrescentado para evitar confusões entre uma variável normal e uma variável que contém um array de valores.

### Histórico

|            |                                              |
|------------|----------------------------------------------|
| 1.99.99.55 | Acrescentada ao dim a cópia de um array para outro |
| 1.99.99.57 | Acrescentado o operador de atribuição de preenchimento |
| 1.99.99.72 | Acrescentada a nota sobre a passagem de arrays |
| 2.0.0.0 | Possibilidade de alterar a base dos arrays |
| 2.1.2 | As listas que atribuem um array podem ocupar várias linhas |
