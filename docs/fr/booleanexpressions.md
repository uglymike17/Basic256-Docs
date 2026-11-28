---
title: "Expressions booléennes"
sidebar_label: "Expressions booléennes"
---

## Expressions booléennes

Une expression booléenne est une expression qui répond à une question par vrai ou faux.

BASIC-256 n’a pas de type booléen à part. Vrai est le nombre entier **1** et faux le nombre entier **0** (voir [Constantes booléennes](./booleanconstants.md)) : une expression booléenne est donc une expression entière dont la valeur se trouve être l’une de ces deux-là. Le résultat peut ainsi être rangé dans une variable, affiché, ou même additionné.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

affiche

    1
    0
    2

Les expressions booléennes se construisent avec les [opérateurs de comparaison](./comparisonoperators.md), les [opérateurs logiques](./logicaloperators.md), les constantes **true** et **false**, et toute fonction qui répond à une question par vrai ou faux, comme [Exists](./exists.md) ou [IsNumeric](./isnumeric.md).

### Quand une valeur compte comme vraie

Partout où une valeur vraie ou fausse est attendue — dans un [If](./if.md), un [While](./while.md) ou un [Until](./do.md), ou de part et d’autre de NOT, AND, OR et XOR — n’importe quelle valeur peut être utilisée. Elle est jugée ainsi :

|                                          |                                                                                                                   |
|------------------------------------------|-------------------------------------------------------------------------------------------------------------------|
| Valeur                                   | Compte comme                                                                                                      |
| Un nombre entier                         | Vrai s’il n’est pas nul.                                                                                          |
| Un nombre décimal                        | Vrai s’il s’écarte de zéro de plus de 0.00000001. Un nombre plus petit, comme 0.000000001, compte comme **faux**. |
| Une chaîne                               | Vraie si elle n’est pas vide. Toute chaîne non vide est vraie, y compris “0” et “false”.                          |
| Une variable qui n’a jamais été affectée | Faux.                                                                                                             |
| Un tableau ou une map                    | Interdit. Le programme s’arrête avec le message “Unable to convert to a Boolean”.                                 |

### Comment deux valeurs sont comparées

Ce que compare réellement une comparaison dépend du type des deux valeurs :

|                      |                                                                                                                          |
|----------------------|--------------------------------------------------------------------------------------------------------------------------|
| Les deux valeurs     | Sont comparées                                                                                                           |
| Deux nombres entiers | Exactement.                                                                                                              |
| Deux chaînes         | Caractère par caractère, selon les codes des caractères. La comparaison tient compte de la casse et “Z” vient avant “a”. |
| Tout autre cas       | Comme des nombres décimaux, considérés comme égaux s’ils ne diffèrent pas de plus de 0.00000001.                         |

La dernière ligne couvre aussi le cas d’une chaîne comparée à un nombre : la chaîne est d’abord convertie en nombre, et une chaîne qui n’est pas un nombre compte pour 0 et signale “Unable to convert to a number”.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

affiche

    1
    1
    1
    1

La dernière ligne n’est pas ce que donnent la plupart des langages de programmation. En arithmétique binaire, 0.1 + 0.2 ne vaut pas exactement 0.3, mais l’écart est bien inférieur à 0.00000001 : BASIC-256 considère donc les deux valeurs comme égales.

### Les deux côtés sont toujours évalués

AND et OR ne s’arrêtent pas en cours de route. Les deux côtés sont calculés avant que l’opérateur soit appliqué, même quand le côté gauche suffit déjà à donner la réponse. Un appel de fonction à droite d’un AND a donc toujours lieu.

### Différent des opérateurs bit à bit

NOT, AND, OR et XOR portent sur la vérité d’une valeur entière. Les [opérateurs bit à bit](./bitwiseoperators.md) portent sur les bits individuels d’un nombre. Ils ne sont pas interchangeables :

    print 6 and 3
    print 6 & 3

affiche

    1
    2

Six et trois sont tous deux non nuls, donc vrais, et “6 and 3” est vrai. Les bits de six (110) et de trois (011) n’ont qu’un bit en commun, donc “6 & 3” vaut deux.

### Voir Aussi

[Opérateurs bit à bit](./bitwiseoperators.md), [Constantes booléennes](./booleanconstants.md), [Case](./case.md), [Opérateurs de comparaison](./comparisonoperators.md), [Do / Until](./do.md), [Expressions](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Opérateurs logiques](./logicaloperators.md), [Expressions chaînes](./stringexpressions.md), [Variables](./variables.md), [While](./while.md)

### Disponibilité

Présent dans BASIC-256 mais jamais décrit — cette page était vide. Rédigé à partir du code source du [projet de continuation de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
