---
title: "Dbstring"
sidebar_label: "Dbstring"
---

## DBString (Função)

### Formato

**dbstring** ( [expressão_numérica](./numericexpressions.md) )\
**dbstring** ( [número_da_base_de_dados](./integerexpressions.md) , [expressão_numérica](./numericexpressions.md) )\
**dbstring** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [expressão_numérica](./numericexpressions.md) )\
**dbstring** ( [expressão_string](./stringexpressions.md) )\
**dbstring** ( [número_da_base_de_dados](./integerexpressions.md) , [expressão_string](./stringexpressions.md) )\
**dbstring** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [expressão_string](./stringexpressions.md) )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Devolve uma string da coluna indicada, por número ou por nome, na linha atual do conjunto de registos aberto. Se o campo for NULL, é devolvida a string vazia “”. Pode testar se um campo é NULL com a função [DBNull](./dbnull.md).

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
| 0.9.9.22 | Acrescentado o nome ou alias da coluna |
