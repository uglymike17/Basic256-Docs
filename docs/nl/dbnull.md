---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (Functie)

### Formaat

**dbnull** ( [numerieke_uitdrukking](./numericexpressions.md) )\
**dbnull** ( [database_number](./integerexpressions.md) , [numerieke_uitdrukking](./numericexpressions.md) )\
**dbnull** ( [database_number](./integerexpressions.md) , [database_recordset_number](./integerexpressions.md) , [numerieke_uitdrukking](./numericexpressions.md) )\
**dbnull** ( [tekst_uitdrukking](./stringexpressions.md) )\
**dbnull** ( [database_number](./integerexpressions.md) , [tekst_uitdrukking](./stringexpressions.md) )\
**dbnull** ( [database_number](./integerexpressions.md) , [database_recordset_number](./integerexpressions.md) , [tekst_uitdrukking](./stringexpressions.md) )\
geeft [booleaanse_uitdrukking](./booleanexpressions.md) terug

### Beschrijving

Geeft [true](./booleanexpressions.md) terug als de opgegeven kolom (nummer of naam) van de huidige rij van de open recordset een NULL-waarde is. Bevat het veld een waarde, dan krijg je [false](./booleanexpressions.md) terug.

### Voorbeeld

Zie het voorbeeld bij [DBOpen](./dbopen.md).

### Zie ook


### Externe links

Meer informatie over databases in het algemeen en SQLite in het bijzonder vind je op de [SQLite-website](http://sqlite.org) en bij [SQL op Wikipedia](https://nl.wikipedia.org/wiki/SQL).

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.23 | Nieuw in deze versie |
