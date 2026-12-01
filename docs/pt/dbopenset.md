---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (Instrução)

### Formato

**dbopenset** [instrução_sql](./stringexpressions.md)\
**dbopenset** ( [instrução_sql](./stringexpressions.md) )\
**dbopenset** [número_da_base_de_dados](./integerexpressions.md) , [instrução_sql](./stringexpressions.md)\
**dbopenset** ( [número_da_base_de_dados](./integerexpressions.md) , [instrução_sql](./stringexpressions.md) )\
**dbopenset** [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [instrução_sql](./stringexpressions.md)\
**dbopenset** ( [número_da_base_de_dados](./integerexpressions.md) , [número_do_conjunto_de_registos](./integerexpressions.md) , [instrução_sql](./stringexpressions.md) )\

### Descrição

Executa uma instrução SQL e cria um conjunto de registos, para que o programa possa percorrer e usar os resultados.

### Exemplo

Veja o exemplo de utilização na página [DBOpen](./dbopen.md).

### Permissões

A instrução é verificada exatamente como em [DbExecute](./dbexecute.md): `ATTACH DATABASE` e `VACUUM INTO` indicam um ficheiro, e esse ficheiro está sujeito à mesma autorização que qualquer outro. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

*(Veja o [índice](./start.md).)*

### Ligações externas

Pode encontrar mais informação sobre bases de dados em geral, e sobre o SQLite em particular, na [página do SQLite](http://sqlite.org) e no [artigo sobre SQL da Wikipédia](https://pt.wikipedia.org/wiki/SQL).

### Histórico

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Novo nesta versão |
| 0.9.9.19 | Possibilidade de ter 8 ligações a bases de dados |
