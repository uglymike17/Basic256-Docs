---
title: "Freedb"
sidebar_label: "Freedb"
---

## FreeDB (Função)

### Formato

**freedb**\
**freedb** ( )

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

O BASIC256 permite ter várias bases de dados abertas ao mesmo tempo. A função **freedb** devolve um [número_da_base_de_dados](./integerexpressions.md) livre, que pode usar na próxima instrução [DBOpen](./dbopen.md). Quando uma base de dados é fechada, **freedb** devolve esse número à lista de números de bases de dados disponíveis e pode voltar a atribuí-lo.

### Ver também

*(Veja o [índice](./start.md).)*

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.17 | Novo nesta versão |
