---
title: "Dbexecute"
sidebar_label: "Dbexecute"
---

## DBExecute (Istruzione)

### Formato

**dbexecute** [istruzione_sql](./stringexpressions.md)\
**dbexecute** ( [istruzione_sql](./stringexpressions.md) )\
**dbexecute** [numero_database](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md)\
**dbexecute** ( [numero_database](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md) )

### Descrizione

Esegue l'istruzione SQL contenuta nell'espressione stringa sul file di database SQLite aperto. Questa istruzione non crea un recordset.

### Esempio

Vedi l'esempio d'uso nella pagina [DBOpen](./dbopen.md).

### Permessi

L'SQL normale viene passato al database senza modifiche. Due istruzioni indicano un file proprio e vengono controllate prima di essere eseguite: `ATTACH DATABASE`, che apre un secondo file di database, e `VACUUM INTO`, che scrive una copia del database in un nuovo file. Un file nella cartella del programma viene usato senza domande; uno altrove chiede il permesso dell'utente.

`ATTACH DATABASE ':memory:'` non ha bisogno di un file ed è sempre consentito. Un nome scritto come URI `file:`, o costruito con un'espressione invece di essere scritto come testo, viene rifiutato subito, perché non si può sapere che cosa aprirebbe prima che l'istruzione venga eseguita. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Collegamenti esterni

Altre informazioni sui database in generale, e su SQLite in particolare, si trovano nella [pagina di SQLite](http://sqlite.org) e nella [voce SQL di Wikipedia](https://it.wikipedia.org/wiki/Structured_Query_Language).

### Cronologia

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Nuovo in questa versione |
| 0.9.9.19 | Possibilità di avere 8 connessioni a database |
