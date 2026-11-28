---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Opdracht)

### Formaat

**arrayadd** [variabele](./variables.md) , [uitdrukking](./expressions.md)\
**arrayadd** [variabele](./variables.md) , [uitdrukking](./expressions.md) , [uitdrukking](./expressions.md) ...\
**arrayadd** [variabele](./variables.md) , [tabel](./arrays.md)

De tabel mag je ook schrijven als [variabele](./variables.md)\[\].

### Beschrijving

Voegt waarden toe aan het einde van een tabel, zodat die groter wordt. Alles wat al in de tabel zit, blijft waar het was.

- **Twee of meer waarden** worden toegevoegd als één nieuwe rij onderaan een tweedimensionale tabel. Er moeten evenveel waarden zijn als de tabel kolommen heeft.
- **Eén waarde** die je aan een eendimensionale tabel toevoegt, maakt die één element langer, zodat een lijst element per element kan groeien.
- **Een tabel** kan je meegeven in plaats van de waarden. Een eendimensionale tabel wordt gebruikt als een rij met waarden, dus `arrayadd points, {x, y}` doet hetzelfde als `arrayadd points, x, y`. Van een tweedimensionale tabel worden alle rijen toegevoegd, de ene na de andere.

Zit er nog niets in de variabele, dan maakt ArrayAdd er een tabel van met de vorm van wat je toevoegt. Zo kan je in een lus een tabel of een lijst opbouwen zonder eerst [Dim](./dim.md) te gebruiken.

Een eendimensionale tabel wordt bewaard als een tweedimensionale tabel met één rij. Voeg je er twee of meer waarden aan toe, dan komt er dus een tweede rij bij, en daarvoor moet de lijst precies zo lang zijn: `arrayadd a, 3, 4` maakt van `{1, 2}` een tabel van 2 bij 2. Wil je een lijst met meerdere elementen verlengen, voeg ze dan één voor één toe.

#### Fouten

Een rij met een ander aantal waarden dan de tabel kolommen heeft, geeft fout 14 (ERROR_ARRAYNITEMS), en de tabel blijft zoals ze was. Iets toevoegen aan een [Map](./map.md), of aan een variabele met één losse waarde in plaats van een tabel, geeft fout 84 (ERROR_EXPECTEDARRAY). Allebei kan je ze opvangen met [Try](./try.md) of [OnError](./onerror.md).

### Voorbeeld

    # a table of points, built up one row at a time
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # a list, one element at a time
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "error " + lasterror
    end try

toont

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    error 14

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Geschiedenis

|       |                      |
|-------|----------------------|
| 2.3.1 | Nieuw in deze versie |
