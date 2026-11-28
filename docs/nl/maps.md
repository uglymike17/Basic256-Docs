---
title: "Maps"
sidebar_label: "Maps"
---

## Maps

Maps, in Python ook wel dictionaries genoemd, maak je met de opdracht [Map](./map.md). Ze kunnen getallen of strings bevatten. Een bepaald element in een map haal je op met vierkante haken en de string-sleutel die bij het element hoort.

Je kan de operator [Array length](./arraylength.md) \[?\] of de functie [Length](./length.md) gebruiken.

Intern worden maps in alfabetische volgorde bewaard. Je kan gemakkelijk alle elementen van een map overlopen met de opdracht [For Each](./foreach.md).

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "het gemiddelde van de klas is", total/length(grades)

toont

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.0 | Nieuw in deze versie |
