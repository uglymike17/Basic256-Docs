---
title: "Elementen van een map"
sidebar_label: "Elementen van een map"
---

## Map Elements

### Formaat

**map** \[ [sleutel](./stringexpressions.md) \]

### Beschrijving

Als je met de opdracht [Map](./map.md) gezegd hebt dat een variabele een map is, kan je waarden in de map zetten en ophalen met vierkante haken waarin de sleutel staat.

Sleutels zijn strings (waarden of uitdrukkingen). Gebruik je een geheel of decimaal getal als sleutel, dan wordt het omgezet naar een string. Hoofdletters en kleine letters zijn verschillend: "Ann" en "ann" zijn twee verschillende sleutels.

Een sleutel lezen die niet in de map zit geeft fout 126, "Map key has not been assigned a value", net als een variabele lezen die nooit een waarde gekregen heeft (hoe dat gemeld wordt, hangt af van de voorkeur "Afhandeling van niet-toegewezen variabelen tijdens uitvoering"). Wil je weten of een sleutel erin zit, gebruik dan **in**: *sleutel* **in** *map* is waar als de map die sleutel heeft en onwaar als dat niet zo is, en het programma stopt er nooit door. [Assigned](./assigned.md) geeft hetzelfde antwoord.

### Voorbeeld

    map ages
    ages["Ann"] = 12
    ages["Cy"] = 9
    if "Bob" in ages then
        print "Bob is " + ages["Bob"]
    else
        print "Bob zit niet in de map"
    end if
    print "Ann" in ages

toont

    Bob is not in the map
    1

Vóór BASIC256 2.3.2 gaven ook **in** en **assigned** fout 126 bij een sleutel die ontbrak.

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
