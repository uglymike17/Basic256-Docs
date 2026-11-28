---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (Instruction)

### Format

**regexminimal** ( [expression_booléenne](./booleanexpressions.md) )\
**regexminimal** [expression_booléenne](./booleanexpressions.md)

### Description

La bibliothèque d’expressions régulières utilisée (QRegExp) ne permet pas d’indiquer avec un ‘?’ si une répétition est gourmande (greedy) ou paresseuse (lazy), mais cette propriété peut être réglée pour chaque utilisation d’une expression régulière. L’instruction **regexminimal** fixe ce comportement pour toutes les instructions qui utilisent des expressions régulières, jusqu’à la fin du programme. La valeur par défaut est *false*, qui correspond au comportement « gourmand ».

### Exemple

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

affiche

    efgabcdefgabcdefg
    efg

### Voir Aussi

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Historique

|         |                         |
|---------|-------------------------|
| 1.1.2.7 | Nouveau dans la version |
