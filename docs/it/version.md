---
title: "Version"
sidebar_label: "Version"
---

## Version (Funzione)

### Formato

**version**\
**version** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce un numero intero che rappresenta il numero di versione dell'ambiente BASIC-256 in esecuzione.

Il numero codifica la versione in quattro parti come `maggiore * 1000000 + minore * 10000 + correzione * 100 + sotto`, quindi BASIC-256 2.1.0.0 restituisce 2010000.

### Esempio

    print "You are using version " + version()

visualizzerà qualcosa come

    You are using version 2010000

### Vedi anche

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.32 | Nuovo in questa versione |
