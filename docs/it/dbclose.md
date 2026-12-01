---
title: "Dbclose"
sidebar_label: "Dbclose"
---

## DBClose (Istruzione)

### Formato

**dbclose**\
**dbclose** ( )\
**dbclose** [numero_database](./integerexpressions.md)\
**dbclose** ( [numero_database](./integerexpressions.md) )

### Descrizione

Chiude un file di database SQLite aperto. Le connessioni ai database sono numerate da 0 a 7. Se il numero del database è omesso, viene chiuso il file di database n. 0.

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
