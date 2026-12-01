---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (Instrução)

### Formato

**dbopen** [nome_do_ficheiro](./stringexpressions.md)\
**dbopen** ( [nome_do_ficheiro](./stringexpressions.md) )\
**dbopen** [número_da_base_de_dados](./integerexpressions.md) , [nome_do_ficheiro](./stringexpressions.md)\
**dbopen** ( [número_da_base_de_dados](./integerexpressions.md) , [nome_do_ficheiro](./stringexpressions.md) )

### Descrição

Abre um ficheiro de base de dados SQLite. Se o ficheiro não existir, é criado. Um programa pode ter até oito ligações a bases de dados ao mesmo tempo. Se o número da base de dados não for indicado, é usada a ligação 0.

### Exemplo

    #base de dados foo - criar uma base de dados, preencher uma tabela, abrir um conjunto de registos e ler dados da tabela.

    # criar um novo ficheiro de base de dados ou abri-lo
    dbopen "dbtest.sqlite3"

    # apagar a tabela foo antiga - apanhar o erro se a base de dados for nova
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # criar e preencher
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # abrir um conjunto de registos e percorrer as linhas de dados
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # arrumar tudo
    dbclose
    end

    errortrap:
    # aceitar o erro - não mostrar nada - voltar à instrução seguinte
    return

vai mostrar

    1one3.14
    3three9.43
    2two6.28

### Permissões

O ficheiro da base de dados é verificado. Uma base de dados na pasta do próprio programa, ou abaixo dela, abre-se sem perguntas; uma noutro sítio do computador pede autorização ao utilizador, e a instrução falha com `ERROR_PERMISSION` se esta for recusada.

Abrir uma base de dados não dá ao programa acesso livre ao disco através dela: o ficheiro indicado numa instrução `ATTACH DATABASE` ou `VACUUM INTO` passada a [DbExecute](./dbexecute.md) é verificado da mesma maneira. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

*(Veja o [índice](./start.md).)*

### Ligações externas

Pode encontrar mais informação sobre bases de dados em geral, e sobre o SQLite em particular, na [página do SQLite](http://sqlite.org) e no [artigo sobre SQL da Wikipédia](https://pt.wikipedia.org/wiki/SQL).

### Histórico

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Novo nesta versão |
| 0.9.9.19 | Possibilidade de ter 8 ligações a bases de dados |
