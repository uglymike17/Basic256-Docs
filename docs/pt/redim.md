---
title: "Redim"
sidebar_label: "Redim"
---

## Redim (Instrução)

### Formato

**redim** [variável_array](./arrays.md) ( *inteiro* )\
**redim** [variável_array](./arrays.md) ( *inteiro* ) **fill** [expressão](./expressions.md)\
**redim** [variável_array](./arrays.md) \[ *inteiro* \]\
**redim** [variável_array](./arrays.md) \[ *inteiro* \] **fill** [expressão](./expressions.md)\
**redim** [variável_array](./arrays.md) ( [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md))\
**redim** [variável_array](./arrays.md) ( [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)) **fill** [expressão](./expressions.md)\
**redim** [variável_array](./arrays.md) \[ [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)\]\
**redim** [variável_array](./arrays.md) \[ [número_de_linhas](./integerexpressions.md) , [número_de_colunas](./integerexpressions.md)\] **fill** [expressão](./expressions.md)\

### Descrição

Muda o tamanho de um array criado anteriormente, mantendo os dados. Se o array for aumentado, os novos elementos recebem um valor inicial, para poderem ser lidos logo: a string vazia para uma variável cujo nome termina em **$**, e o número inteiro 0 para qualquer outra variável. Acrescente a cláusula fill para lhes dar um valor inicial à sua escolha. Em qualquer dos casos, o preenchimento só chega aos novos elementos, por isso os valores que já estavam no array mantêm-se sempre. Se o array for reduzido, os elementos cortados no fim perdem-se.

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Histórico

|            |                                    |
|------------|------------------------------------|
| 0.9.5t | Novo nesta versão |
| 1.99.99.57 | Acrescentado o preenchimento dos elementos sem valor |
| 2.1 | Os novos elementos são preenchidos com 0 (ou "" para um nome com $) em vez de ficarem sem valor |
