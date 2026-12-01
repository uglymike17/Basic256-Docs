---
title: "Dim"
sidebar_label: "Dim"
---

## Dim (Instrução)

### Formato

#### Criar um array unidimensional

**dim** [variável](./variables.md) ( [tamanho_do_array](./integerexpressions.md) )\
**dim** [variável](./variables.md) ( [tamanho_do_array](./integerexpressions.md) ) **fill** [expressão](./expressions.md)\
**dim** [variável](./variables.md) \[ [tamanho_do_array](./integerexpressions.md) \]\
**dim** [variável](./variables.md) \[ [tamanho_do_array](./integerexpressions.md) \] **fill** [expressão](./expressions.md)

#### Criar um array bidimensional

**dim** [variável](./variables.md) ( [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md))\
**dim** [variável](./variables.md) ( [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)) **fill** [expressão](./expressions.md)\
**dim** [variável](./variables.md) \[ [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)\]\
**dim** [variável](./variables.md) \[ [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)\] **fill** [expressão](./expressions.md)

#### Usar uma lista para criar e preencher um array

**dim** [variável](./variables.md) = [{ lista ... }](./lists.md)\
**dim** [variável](./variables.md)\[\] = [{ lista ... }](./lists.md)\
**dim** [variável](./variables.md) = [{ { lista ... }, { lista ... } ... }](./lists.md)\
**dim** [variável](./variables.md)\[\] = [{ { lista ... }, { lista ... } ... }](./lists.md)

#### Copiar um array para outro

**dim** [variável](./variables.md) = [variável](./variables.md)\[\]\
**dim** [variável](./variables.md)\[\] = [variável](./variables.md)\[\]

#### Preencher um array existente com um único valor

**dim** [variável](./variables.md) **fill** [expressão](./expressions.md)\
**dim** [variável](./variables.md)\[\] **fill** [expressão](./expressions.md)

### Descrição

Cria um novo array unidimensional com o comprimento *inteiro* indicado, ou um array bidimensional que pode ser acedido por *linha* e *coluna*. Cada elemento recebe um valor inicial, para poder ser lido logo: uma variável cujo nome termina em **$** é preenchida com a string vazia, e qualquer outra variável com o número inteiro 0. Pode acrescentar a opção fill para preencher todos os elementos com um único valor à sua escolha.\
O primeiro elemento de um array tem o índice 0 (zero). Os índices vão de 0 a comprimento-1.

A instrução **dim** também pode criar um novo array que é uma cópia de outro array. A forma “DIM var = var” faz isso: dimensiona um novo array na memória e copia para ele todos os dados do array original.

### Exemplo

    dim z = {1, 2, 3, 4, 5}
    print z[0] + " " + z[4]

vai mostrar

    1 5

### Segundo exemplo

    dim c(4)
    c[0] = "cow"
    c[1] = "brown"
    c[2] = "how"
    c[3] = "now"
    print c[2] + " " + c[3] + " ";
    print c[1] + " " + c[0] + "?"

vai mostrar

    how now brown cow?

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Histórico

|            |                                                    |
|------------|----------------------------------------------------|
| 1.99.99.55 | Documentação revista e acrescentada a cópia de arrays. |
| 1.99.99.56 | Acrescentada a cláusula fill |
| 1.99.99.57 | Acrescentadas mais opções de preenchimento |
| 1.99.99.72 | Acrescentados os \[\] ao atribuir um array a partir de outro |
| 2.1 | Os elementos são preenchidos com 0 (ou "" para um nome com $) em vez de ficarem sem valor |
