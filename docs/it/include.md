---
title: "Include"
sidebar_label: "Include"
---

## Include (Istruzione)

### Formato

**include** ["nome_file"](./stringconstants.md)

### Descrizione

Inserisce nel programma un file sorgente esterno al momento della compilazione (quando si preme il pulsante Esegui). L'argomento dell'istruzione Include deve essere una costante stringa.

### Esempio

##### salvato come smilerandom.kbs

    include "smilesubroutine.kbs"
    clg
    while true
       call drawsmile(300*rand, 300*rand, 50*rand+5)
    end while
    end

##### salvato come smilesubroutine.kbs

    subroutine drawsmile(x,y,r)
       # disegna una faccina con centro in x,y e raggio r
       # posiziona e dimensiona tutto con frazioni del raggio
       color black, yellow
       penwidth 1
       circle x, y, r
       color black
       circle x, y+.2*r, .5*r
       color yellow
       circle x, y, .5*r
       color black
       eye = int(.1*r)
       if eye=0 then eye = 1
       circle x-.35*r, y-.3*r, eye
       circle x+.35*r, y-.3*r, eye
    end subroutine

### Vedi anche

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.69 | Nuovo in questa versione |
