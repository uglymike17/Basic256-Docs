---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Opdracht)

### Formaat

**arraybase** [0 of 1](./integerexpressions.md)\
**array base** [0 of 1](./integerexpressions.md)

### Beschrijving

Standaard gebruik je een geheel getal van 0 tot één minder dan de lengte van de tabel als index voor de waarden in een tabel. Dat kan je veranderen met de opdracht arraybase. Je kan nul opgeven (de standaard) of 1, zodat de index begint bij 1 en tot de lengte van de tabel gaat.

### Voorbeeld

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Functie)

### Formaat

**getarraybase**\
**getarraybase** ( )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft de array base terug die nu geldt — 0 of 1 — zoals ingesteld met de opdracht [ArrayBase](./arraybase.md). Standaard is dat 0.

Dat is handig in een [Function](./function.md), [Subroutine](./subroutine.md) of [module](./modules.md) die tabellen juist moet aanspreken, welke base het programma dat haar aanroept ook gekozen heeft.

### Voorbeeld

    b = getarraybase
    print "de index begint bij " + b

    arraybase 1
    print "de index begint bij " + getarraybase()

toont

    indexing starts at 0
    indexing starts at 1

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.0 | Nieuw in deze versie |
