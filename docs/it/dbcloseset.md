---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (Istruzione)

### Formato

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [numero_database](./integerexpressions.md)\
**dbcloseset** ( [numero_database](./integerexpressions.md) )\
**dbcloseset** [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md)\
**dbcloseset** ( [numero_database](./integerexpressions.md), [numero_recordset](./integerexpressions.md) )

### Descrizione

Chiude il recordset aperto con [DBOpenSet](./dbopenset.md).

### Esempio

Vedi l'esempio d'uso nella pagina [DBOpen](./dbopen.md).

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Collegamenti esterni

Altre informazioni sui database in generale, e su SQLite in particolare, si trovano nella [pagina di SQLite](http://sqlite.org) e nella [voce SQL di Wikipedia](https://it.wikipedia.org/wiki/Structured_Query_Language).

### Cronologia

|          |                                              |
|----------|----------------------------------------------|
| 0.9.6y | Nuovo in questa versione |
| 0.9.9.19 | Possibilità di avere 8 connessioni a database |
