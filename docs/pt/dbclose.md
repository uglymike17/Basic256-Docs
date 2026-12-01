---
title: "Dbclose"
sidebar_label: "Dbclose"
---

## DBClose (Instrução)

### Formato

**dbclose**\
**dbclose** ( )\
**dbclose** [número_da_base_de_dados](./integerexpressions.md)\
**dbclose** ( [número_da_base_de_dados](./integerexpressions.md) )

### Descrição

Fecha um ficheiro de base de dados SQLite aberto. As ligações a bases de dados são numeradas de 0 a 7. Se o número da base de dados for omitido, é fechado o ficheiro de base de dados n.º 0.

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
