---
title: "Freedbset"
sidebar_label: "Freedbset"
---

## FreeDBSet (Functie)

### Formaat

**freedbset** ( [database_number](./integerexpressions.md) )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Met BASIC256 kan je meerdere databases met meerdere resultatensets tegelijk openen. De functie **freedbset** geeft voor een open databaseverbinding een vrij [resultatenset_nummer](./integerexpressions.md) terug dat je bij je volgende [DBOpenSet](./dbopenset.md) kan gebruiken. Zodra een set gesloten is, zet **freedbset** dat nummer terug in de lijst van vrije setnummers en kan het opnieuw uitgeven.

### Zie ook


### Geschiedenis

|          |       |
|----------|-------|
| 0.9.9.17 | Nieuw |
