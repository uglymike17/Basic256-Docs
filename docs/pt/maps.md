---
title: "Maps"
sidebar_label: "Maps"
---

## Maps

Os maps, também conhecidos como dicionários em Python, são criados com a instrução [Map](./map.md). Podem guardar dados numéricos ou strings. Para aceder a um elemento de um map usam-se parênteses retos com a chave string associada a esse elemento.

Pode usar o operador [comprimento de arrays](./arraylength.md) \[?\] ou a função [Length](./length.md).

Internamente, os maps são guardados por ordem alfabética. Pode percorrer facilmente um map com a instrução [For Each](./foreach.md).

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

### Histórico

|         |                |
|---------|----------------|
| 2.0.0.0 | Novo nesta versão |
