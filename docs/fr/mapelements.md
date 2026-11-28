---
title: "Éléments de map"
sidebar_label: "Éléments de map"
---

## Éléments de map

### Format

**map** \[ [clé](./stringexpressions.md) \]

### Description

Une fois une variable déclarée comme map avec l’instruction [Map](./map.md), vous pouvez modifier et lire les valeurs de la map à l’aide de crochets contenant la clé.

Les clés doivent être des valeurs ou expressions de type chaîne. Si vous utilisez un entier ou un nombre décimal comme clé, il est converti en chaîne. Les clés tiennent compte de la casse : "Anne" et "anne" sont deux clés différentes.

Lire une clé absente de la map provoque l’erreur 126, "Map key has not been assigned a value", comme la lecture d’une variable qui n’a jamais été affectée (la façon dont elle est signalée dépend de la préférence « Traitement des variables non affectées à l’exécution »). Pour savoir si une clé est présente, utilisez **in** : *clé* **in** *map* est vrai quand la map contient cette clé et faux sinon, et n’arrête jamais le programme. [Assigned](./assigned.md) donne la même réponse.

### Exemple

    map ages
    ages["Anne"] = 12
    ages["Cy"] = 9
    if "Paul" in ages then
        print "Paul a " + ages["Paul"] + " ans"
    else
        print "Paul n’est pas dans la map"
    end if
    print "Anne" in ages

affiche

    Paul n’est pas dans la map
    1

Avant BASIC256 2.3.2, **in** et **assigned** provoquaient eux aussi l’erreur 126 pour une clé absente.

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)
