---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Istruzione)

### Formato

**regexminimal** ( [espressione_booleana](./booleanexpressions.md) )\
**regexminimal** [espressione_booleana](./booleanexpressions.md)

### Descrizione

La libreria di espressioni regolari sottostante (QRegExp) non permette di usare ‘?’ per indicare se una ripetizione è avida (greedy) o pigra (lazy), ma questa proprietà si può impostare per ogni uso di un'espressione regolare. L'istruzione **regexminimal** imposta il comportamento di tutte le istruzioni che usano espressioni regolari fino alla fine del programma. Il valore predefinito è *false*, che indica il comportamento “avido”.

### Esempio

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

mostra

    efgabcdefgabcdefg
    efg

### Vedi anche

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Cronologia

|         |                |
|---------|----------------|
| 1.1.2.7 | Nuovo in questa versione |
