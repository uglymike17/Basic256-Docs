---
title: "Include"
sidebar_label: "Include"
---

## Include (Instruction)

### Format

**include** ["nom_fichier"](./stringconstants.md)

### Description

Insère dans le programme un fichier source externe au moment de la compilation (quand on appuie sur le bouton Exécuter). L’argument de l’instruction Include doit être une constante chaîne.

### Exemple

##### enregistré sous smilerandom.kbs

    include "smilesubroutine.kbs"
    clg
    while true
       call drawsmile(300*rand, 300*rand, 50*rand+5)
    end while
    end

##### enregistré sous smilesubroutine.kbs

    subroutine drawsmile(x,y,r)
       # dessine un sourire centré en x,y et de rayon r
       # positionne et dimensionne tout en fractions du rayon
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

### Voir Aussi

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Historique

|          |                         |
|----------|-------------------------|
| 0.9.9.69 | Nouveau dans la version |
