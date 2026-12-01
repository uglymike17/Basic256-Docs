---
title: "Freedbset"
sidebar_label: "Freedbset"
---

## FreeDBSet (Função)

### Formato

**freedbset** ( [número_da_base_de_dados](./integerexpressions.md) )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

O BASIC256 permite ter várias bases de dados, com vários conjuntos de resultados, abertas ao mesmo tempo. A função **freedbset** devolve um [número_do_conjunto_de_registos](./integerexpressions.md) livre numa ligação a uma base de dados aberta, que pode usar na próxima instrução [DBOpenSet](./dbopenset.md). Quando um conjunto de registos é fechado, **freedbset** devolve esse número à lista de números de conjuntos disponíveis e pode voltar a atribuí-lo.

### Ver também

*(Veja o [índice](./start.md).)*

### Histórico

|          |     |
|----------|-----|
| 0.9.9.17 | Novo |
