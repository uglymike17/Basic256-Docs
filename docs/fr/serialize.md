---
title: "Serialize"
sidebar_label: "Serialize"
---

## Serialize (Fonction)

### Format

**serialize** ( [variable\[](./arrays.md)\] )\
**serialize** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

retourne une [expression_chaîne](./stringexpressions.md)

### Description

La fonction serialize crée une chaîne qui encode les dimensions, les types et les valeurs d’un tableau. La fonction [Unserialize](./unserialize.md) prend une chaîne « sérialisée » et retourne un tableau ou une liste.

On crée souvent une chaîne sérialisée pour enregistrer les valeurs d’un tableau dans un fichier de données ou dans une table de base de données.

#### Format du tableau sérialisé

La chaîne qui représente les données du tableau est une suite de valeurs séparées par des deux-points « : ». La première valeur est le nombre de lignes et la deuxième le nombre de colonnes. Un tableau à une dimension a une seule ligne (1), sa longueur figurant dans la deuxième valeur. Viennent ensuite les éléments du tableau. Le premier caractère de chaque valeur est un marqueur qui indique le type de donnée (« 0 » non assigné, « 1 » entier, « 2 » décimal et « 3 » chaîne), suivi des données elles-mêmes. Les chaînes sont converties en hexadécimal, si bien que tout caractère Unicode ou spécial est conservé sans modification. Les chaînes retournées ne contiennent QUE « : », « . », « 0 » à « 9 » et « a » à « f ».

Le tableau {1,2,3,4,5.555,"six"} serait sérialisé en « 1:6:11:12:13:14:25.555:3736978 » et le tableau {{1,2},{3,4}} en « 2:2:11:12:13:14 ».

### Exemple

    dim a(3,4)
    a[0,0] = 0
    a[1,1] = 1
    a[2,2] = 2
    a[0,1] = 'string with "quotes"'
    a[1,2] = 1.234

    stuff = serialize(a[])
    print stuff

    dim c = unserialize(stuff)
    # le tableau c est une copie exacte du tableau a

affichera

    3:4:10:3737472696e672077697468202271756f74657322:0:0:0:11:21.234:0:0:0:12:0

### Voir Aussi

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historique

|            |                |
|------------|----------------|
| 1.99.99.66 | Nouveau dans la version |
| 1.99.99.72 | ajout des \[\] obligatoires pour passer un tableau |
