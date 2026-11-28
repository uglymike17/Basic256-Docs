---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Opdracht)

### Formaat

**regexminimal** ( [booleaanse_uitdrukking](./booleanexpressions.md) )\
**regexminimal** [booleaanse_uitdrukking](./booleanexpressions.md)

### Beschrijving

De onderliggende bibliotheek voor reguliere uitdrukkingen (QRegExp) ondersteunt geen ‘?’ om aan te geven of een herhaling gulzig (greedy) of lui (lazy) is, maar je kan die eigenschap wel instellen. De opdracht **regexminimal** bepaalt het gedrag van alle opdrachten met reguliere uitdrukkingen, tot het programma stopt. Standaard is de waarde *false*, wat “gulzig” betekent.

### Voorbeeld

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

Toont

    efgabcdefgabcdefg
    efg

### Zie ook

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 1.1.2.7 | Nieuw in deze versie |
