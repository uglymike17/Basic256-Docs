---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Instrução)

### Formato

**regexminimal** ( [expressão_booleana](./booleanexpressions.md) )\
**regexminimal** [expressão_booleana](./booleanexpressions.md)

### Descrição

A biblioteca de expressões regulares usada por baixo (QRegExp) não aceita o uso de ‘?’ para indicar se uma repetição é gulosa (greedy) ou preguiçosa (lazy), mas esta propriedade pode ser definida para cada uso de uma expressão regular. A instrução **regexminimal** define o comportamento de todas as instruções que usam expressões regulares, até o programa terminar. O valor predefinido é *false*, que indica o comportamento “guloso”.

### Exemplo

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

mostra

    efgabcdefgabcdefg
    efg

### Ver também

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Histórico

|         |                |
|---------|----------------|
| 1.1.2.7 | Novo nesta versão |
