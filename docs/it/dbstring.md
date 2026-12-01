---
title: "Dbstring"
sidebar_label: "Dbstring"
---

## DBString (Funzione)

### Formato

**dbstring** ( [espressione_numerica](./numericexpressions.md) )\
**dbstring** ( [numero_database](./integerexpressions.md) , [espressione_numerica](./numericexpressions.md) )\
**dbstring** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [espressione_numerica](./numericexpressions.md) )\
**dbstring** ( [espressione_stringa](./stringexpressions.md) )\
**dbstring** ( [numero_database](./integerexpressions.md) , [espressione_stringa](./stringexpressions.md) )\
**dbstring** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [espressione_stringa](./stringexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce una stringa dalla colonna indicata, per numero o per nome, della riga corrente del recordset aperto. Se il campo è NULL viene restituita la stringa vuota “”. Puoi controllare se un campo è NULL con la funzione [DBNull](./dbnull.md).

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
| 0.9.9.22 | Aggiunto il nome o alias della colonna |
