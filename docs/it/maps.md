---
title: "Map"
sidebar_label: "Map"
---

## Map

Le map, chiamate anche dizionari in Python, si creano con l'istruzione [Map](./map.md). Possono contenere dati numerici o stringhe. Per accedere a un elemento di una map si usano le parentesi quadre con la chiave stringa associata all'elemento.

Puoi usare l'operatore [lunghezza dell'array](./arraylength.md) \[?\] o la funzione [Length](./length.md).

Internamente le map sono memorizzate in ordine alfabetico. Puoi scorrere facilmente una map con l'istruzione [For Each](./foreach.md).

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "the class average is", total/length(grades)

mostra

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.0 | Nuovo in questa versione |
