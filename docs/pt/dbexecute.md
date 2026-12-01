---
title: "Dbexecute"
sidebar_label: "Dbexecute"
---

## DBExecute (Instrução)

### Formato

**dbexecute** [instrução_sql](./stringexpressions.md)\
**dbexecute** ( [instrução_sql](./stringexpressions.md) )\
**dbexecute** [número_da_base_de_dados](./integerexpressions.md) , [instrução_sql](./stringexpressions.md)\
**dbexecute** ( [número_da_base_de_dados](./integerexpressions.md) , [instrução_sql](./stringexpressions.md) )

### Descrição

Executa a instrução SQL contida na expressão string sobre o ficheiro de base de dados SQLite aberto. Esta instrução não cria um conjunto de registos.

### Exemplo

Veja o exemplo de utilização na página [DBOpen](./dbopen.md).

### Permissões

O SQL normal é passado à base de dados sem alterações. Duas instruções indicam um ficheiro próprio e são verificadas antes de serem executadas: `ATTACH DATABASE`, que abre um segundo ficheiro de base de dados, e `VACUUM INTO`, que escreve uma cópia da base de dados num ficheiro novo. Um ficheiro na pasta do próprio programa é usado sem perguntas; um ficheiro noutro sítio pede autorização ao utilizador.

`ATTACH DATABASE ':memory:'` não precisa de ficheiro e é sempre permitido. Um nome escrito como URI `file:`, ou construído por uma expressão em vez de escrito como texto, é recusado logo, porque não é possível saber o que abriria antes de a instrução ser executada. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

*(Veja o [índice](./start.md).)*

### Ligações externas

Pode encontrar mais informação sobre bases de dados em geral, e sobre o SQLite em particular, na [página do SQLite](http://sqlite.org) e no [artigo sobre SQL da Wikipédia](https://pt.wikipedia.org/wiki/SQL).

### Histórico

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Novo nesta versão |
| 0.9.9.19 | Possibilidade de ter 8 ligações a bases de dados |
