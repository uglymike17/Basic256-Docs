---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (Istruzione)

### Formato

**dbopen** [nome_file](./stringexpressions.md)\
**dbopen** ( [nome_file](./stringexpressions.md) )\
**dbopen** [numero_database](./integerexpressions.md) , [nome_file](./stringexpressions.md)\
**dbopen** ( [numero_database](./integerexpressions.md) , [nome_file](./stringexpressions.md) )

### Descrizione

Apre un file di database SQLite. Se il file non esiste, viene creato. Un programma può avere fino a otto connessioni a database contemporaneamente. Se il numero del database non è indicato, viene usata la connessione 0.

### Esempio

    #database foo - crea un database, popola una tabella, apre un recordset e legge i dati dalla tabella.

    # crea un nuovo file di database o lo apre
    dbopen "dbtest.sqlite3"

    # cancella la vecchia tabella foo - intercetta l'errore se il database è nuovo
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # crea e popola
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # apre un recordset e scorre le righe di dati
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # chiude tutto
    dbclose
    end

    errortrap:
    # accetta l'errore - non mostra nulla - torna all'istruzione successiva
    return

visualizzerà

    1one3.14
    3three9.43
    2two6.28

### Permessi

Il file del database viene controllato. Un database nella cartella del programma, o sotto di essa, si apre senza domande; uno in un altro punto del computer chiede il permesso dell'utente, e l'istruzione fallisce con `ERROR_PERMISSION` se il permesso viene negato.

Aprire un database non dà al programma libero accesso al disco attraverso di esso: il file indicato da un'istruzione `ATTACH DATABASE` o `VACUUM INTO` passata a [DbExecute](./dbexecute.md) viene controllato allo stesso modo. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Collegamenti esterni

Altre informazioni sui database in generale, e su SQLite in particolare, si trovano nella [pagina di SQLite](http://sqlite.org) e nella [voce SQL di Wikipedia](https://it.wikipedia.org/wiki/Structured_Query_Language).

### Cronologia

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Nuovo in questa versione |
| 0.9.9.19 | Possibilità di avere 8 connessioni a database |
