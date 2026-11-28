---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Functie)

### Formaat

**typeof** ( uitdrukking )\
**typeof** ( variabele )\
geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft een getal terug dat het type voorstelt van de waarde die je meegaf.

| Teruggegeven waarden |        |                               |
|----------------------|--------|-------------------------------|
| Constante            | Waarde | Type                          |
| TYPE_UNASSIGNED      | 0      | Variabele zonder waarde       |
| TYPE_INT             | 1      | Geheel getal                  |
| TYPE_FLOAT           | 2      | Decimaal getal                |
| TYPE_STRING          | 3      | String                        |
| TYPE_ARRAY           | 4      | Tabelvariabele                |
| TYPE_REF             | 5      | Verwijzing naar een variabele |
| TYPE_MAP             | 6      | Map                           |

### Voorbeeld

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

Toont iets als

    0
    1
    2
    3
    4

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Geschiedenis

|           |                      |
|-----------|----------------------|
| 1.99.99.8 | Nieuw in deze versie |
| 2.0.0.0   | Map toegevoegd       |
