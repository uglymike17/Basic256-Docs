---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Função)

### Formato

**typeof** ( expressão )\
**typeof** ( variável )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve um número que representa o tipo do valor passado.

| Valores devolvidos |       |                     |
|-----------------|-------|---------------------|
| Constante       | Valor | Tipo                |
| TYPE_UNASSIGNED | 0     | Variável sem valor  |
| TYPE_INT        | 1     | Inteiro             |
| TYPE_FLOAT      | 2     | Número decimal      |
| TYPE_STRING     | 3     | String              |
| TYPE_ARRAY      | 4     | Variável array      |
| TYPE_REF        | 5     | Referência a variável |
| TYPE_MAP        | 6     | Map                 |

### Exemplo

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

vai mostrar algo como

    0
    1
    2
    3
    4

### Ver também

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Histórico

|           |                |
|-----------|----------------|
| 1.99.99.8 | Novo nesta versão |
| 2.0.0.0 | Acrescentado o map |
