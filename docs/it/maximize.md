---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Istruzione)

### Formato

**maximize** ( [espressione_booleana](./booleanexpressions.md) )\
**maximize** [espressione_booleana](./booleanexpressions.md)

### Descrizione

Ingrandisce o ripristina, da dentro un programma, la finestra principale di BASIC-256 — quella che contiene le finestre di scrittura, Output testo e Output grafica.

**maximize 1** fa esattamente ciò che fa il pulsante di ingrandimento della finestra, e **maximize 0** fa ciò che fa il pulsante di ripristino, riportando la finestra alla dimensione e alla posizione che aveva prima di essere ingrandita.

Le finestre interne si dividono lo spazio in più come quando ingrandisci a mano: la finestra di scrittura tiene al massimo due terzi della larghezza e le finestre grafica e di testo si dividono il resto.

Poiché si tratta del normale stato della finestra e non di un'impostazione a sé, viene ricordato insieme al resto della geometria delle finestre quando BASIC-256 si chiude, proprio come quando premi tu quei pulsanti. Un programma che ingrandisce la finestra la lascia quindi ingrandita al prossimo avvio di BASIC-256. Aggiungi un **maximize 0** alla fine del programma se non è quello che vuoi.

A differenza di [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) e [OutputVisible](./outputvisible.md), che mostrano e nascondono i pannelli dentro la finestra principale, **maximize** cambia la finestra principale stessa. Le due cose si possono combinare — nascondi i pannelli che non ti servono, poi ingrandisci ciò che resta.

Due casi in cui l'istruzione non fa nulla:

- Un programma avviato con l'[opzione della riga di comando](./commandline.md) **-f** (**--full**) viene ridimensionato per riempire lo schermo disponibile senza mai essere ingrandito, quindi **maximize 0** lì non trova nulla da ripristinare. **maximize 1** funziona comunque.
- Un programma avviato con **-s** (**--silent**) non ha alcuna finestra sullo schermo, quindi nessuno dei due valori ha qualcosa su cui agire.

### Esempio

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### Vedi anche

[Opzioni della riga di comando](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Nuovo nella versione

2.1.0.0
