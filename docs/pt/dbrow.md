---
title: "Dbrow"
sidebar_label: "Dbrow"
---

## DBRow (Função)

### Formato

**dbrow**\
**dbrow** ( )\
**dbrow** ( [número_da_base_de_dados](./integerexpressions.md) )\
**dbrow** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) )

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Função que avança o conjunto de registos para a linha seguinte. Devolve verdadeiro se houver uma linha, ou falso se tivermos chegado ao fim do conjunto de registos.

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
