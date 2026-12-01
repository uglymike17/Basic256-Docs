---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (Istruzione)

### Formato

**dbopenset** [istruzione_sql](./stringexpressions.md)\
**dbopenset** ( [istruzione_sql](./stringexpressions.md) )\
**dbopenset** [numero_database](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md)\
**dbopenset** ( [numero_database](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md) )\
**dbopenset** [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md)\
**dbopenset** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [istruzione_sql](./stringexpressions.md) )\

### Descrizione

Esegue un'istruzione SQL e crea un recordset, così che il programma possa scorrerne e usarne i risultati.

### Esempio

Vedi l'esempio d'uso nella pagina [DBOpen](./dbopen.md).

### Permessi

L'istruzione viene controllata esattamente come in [DbExecute](./dbexecute.md): `ATTACH DATABASE` e `VACUUM INTO` indicano un file, e quel file è soggetto allo stesso permesso di qualunque altro. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Collegamenti esterni

Altre informazioni sui database in generale, e su SQLite in particolare, si trovano nella [pagina di SQLite](http://sqlite.org) e nella [voce SQL di Wikipedia](https://it.wikipedia.org/wiki/Structured_Query_Language).

### Cronologia

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Nuovo in questa versione |
| 0.9.9.19 | Possibilità di avere 8 connessioni a database |
