---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Função)

### Formato

**dbnull** ( [expressão_numérica](./numericexpressions.md) )\
**dbnull** ( [número_da_base_de_dados](./integerexpressions.md) , [expressão_numérica](./numericexpressions.md) )\
**dbnull** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [expressão_numérica](./numericexpressions.md) )\
**dbnull** ( [expressão_string](./stringexpressions.md) )\
**dbnull** ( [número_da_base_de_dados](./integerexpressions.md) , [expressão_string](./stringexpressions.md) )\
**dbnull** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [expressão_string](./stringexpressions.md) )

devolve [expressão_booleana](./booleanexpressions.md)

### Descrição

Devolve [true](./booleanexpressions.md) se a coluna indicada, por número ou por nome, na linha atual do conjunto de registos aberto tiver o valor NULL. Se o campo tiver um valor, é devolvido [false](./booleanexpressions.md).

### Exemplo

Veja o exemplo de utilização na página [DBOpen](./dbopen.md).

### Ver também

*(Veja o [índice](./start.md).)*

### Ligações externas

Pode encontrar mais informação sobre bases de dados em geral, e sobre o SQLite em particular, na [página do SQLite](http://sqlite.org) e no [artigo sobre SQL da Wikipédia](https://pt.wikipedia.org/wiki/SQL).

### Histórico

|          |                |
|----------|----------------|
| 0.9.9.23 | Novo nesta versão |
