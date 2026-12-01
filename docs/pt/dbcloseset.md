---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (Instrução)

### Formato

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [número_da_base_de_dados](./integerexpressions.md)\
**dbcloseset** ( [número_da_base_de_dados](./integerexpressions.md) )\
**dbcloseset** [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md)\
**dbcloseset** ( [número_da_base_de_dados](./integerexpressions.md), [número_do_conjunto_de_registos](./integerexpressions.md) )

### Descrição

Fecha o conjunto de registos aberto por [DBOpenSet](./dbopenset.md).

### Exemplo

Veja o exemplo de utilização na página [DBOpen](./dbopen.md).

### Ver também

*(Veja o [índice](./start.md).)*

### Ligações externas

Pode encontrar mais informação sobre bases de dados em geral, e sobre o SQLite em particular, na [página do SQLite](http://sqlite.org) e no [artigo sobre SQL da Wikipédia](https://pt.wikipedia.org/wiki/SQL).

### Histórico

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Novo nesta versão |
| 0.9.9.19 | Possibilidade de ter 8 ligações a bases de dados |
