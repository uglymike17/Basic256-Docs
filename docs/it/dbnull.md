---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Funzione)

### Formato

**dbnull** ( [espressione_numerica](./numericexpressions.md) )\
**dbnull** ( [numero_database](./integerexpressions.md) , [espressione_numerica](./numericexpressions.md) )\
**dbnull** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [espressione_numerica](./numericexpressions.md) )\
**dbnull** ( [espressione_stringa](./stringexpressions.md) )\
**dbnull** ( [numero_database](./integerexpressions.md) , [espressione_stringa](./stringexpressions.md) )\
**dbnull** ( [numero_database](./integerexpressions.md) , [numero_recordset](./integerexpressions.md) , [espressione_stringa](./stringexpressions.md) )

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Restituisce [true](./booleanexpressions.md) se la colonna indicata, per numero o per nome, della riga corrente del recordset aperto contiene il valore NULL. Se il campo contiene un valore viene restituito [false](./booleanexpressions.md).

### Esempio

Vedi l'esempio d'uso nella pagina [DBOpen](./dbopen.md).

### Vedi anche

*(Vedi l'[indice](./start.md).)*

### Collegamenti esterni

Altre informazioni sui database in generale, e su SQLite in particolare, si trovano nella [pagina di SQLite](http://sqlite.org) e nella [voce SQL di Wikipedia](https://it.wikipedia.org/wiki/Structured_Query_Language).

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.23 | Nuovo in questa versione |
