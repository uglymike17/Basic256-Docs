---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Opdracht)

### Formaat

**assigned**([variabele](./variables.md))\
**assigned**([Array_Variable\[i](./arrayelements.md)\])\
**assigned**([tabelvariabele\[rij, kolom](./arrayelements.md)\])\
**assigned**([Map_Variable\[sleutel](./mapelements.md)\])

geeft [booleaanse_uitdrukking](./booleanexpressions.md) terug

### Beschrijving

Geeft waar terug als deze variabele, dit element van een tabel of dit element van een map een waarde gekregen heeft, en onwaar als dat niet zo is of als [Unassign](./unassign.md) de waarde gewist heeft. Het programma stopt hierdoor nooit, dus zo controleer je een variabele voordat je ze leest. Bij een map zegt het of de sleutel in de map zit, net als [*sleutel* in *map*](./mapelements.md). Een element van een tabel die met [Dim](./dim.md) gemaakt werd heeft altijd een waarde, want DIM vult de tabel met 0.

### Voorbeeld

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

toont

    1
    0
    1
    0
    1
    0

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Geschiedenis

|         |                                                                                                                       |
|---------|-----------------------------------------------------------------------------------------------------------------------|
| 2.0.0.0 | Nieuw in deze versie                                                                                                  |
| 2.3.2   | Een sleutel die niet in de map zit geeft onwaar terug in plaats van fout 126, "Map key has not been assigned a value" |
