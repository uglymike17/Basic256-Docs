---
title: "Dbrow"
sidebar_label: "Dbrow"
---

## DBRow (Funzione)

### Formato

**dbrow**\
**dbrow** ( )\
**dbrow** ( [numero_database](./integerexpressions.md) )\
**dbrow** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Funzione che fa avanzare il recordset alla riga successiva. Restituisce vero se c'è una riga, o falso se si è arrivati alla fine del recordset.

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
