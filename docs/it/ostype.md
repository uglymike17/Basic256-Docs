---
title: "Ostype"
sidebar_label: "Ostype"
---

## Ostype (Funzione)

### Formato

**ostype**\
**ostype** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce un numero che rappresenta il sistema operativo/ambiente per cui è stato compilato questo eseguibile di BASIC256.

| Valori restituiti |        |
|------------------|--------|
| Costante         | Valore |
| OSTYPE_WINDOWS   | 0      |
| OSTYPE_LINUX     | 1      |
| OSTYPE_MACINTOSH | 2      |
| OSTYPE_ANDROID   | 3      |

### Esempio

    print "You are using a ";
    if ostype() = 0 then
       print "windows";
    else
       print "non-windows";
    end if
    print " machine."

visualizzerà qualcosa come

    You are using a non-windows machine.

### Vedi anche

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Cronologia

|            |                       |
|------------|-----------------------|
| 0.9.6.58 | Nuovo in questa versione |
| 1.0.1.0 | Aggiunto Android |
| 1.99.99.58 | Aggiunte le costanti con nome |
