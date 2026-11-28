---
title: "Expressions chaînes"
sidebar_label: "Expressions chaînes"
---

## Expressions chaînes de caractères

Une expression chaîne est une expression dont la valeur est du texte. Elle est construite à partir de [constantes chaînes](./stringconstants.md), de [variables](./variables.md), des [opérateurs de chaînes](./stringoperators.md) et des nombreuses fonctions qui retournent du texte.

### Écrire le texte lui-même

Une constante chaîne s’écrit entre guillemets doubles ou entre guillemets simples. Une constante ne peut pas contenir le guillemet qui l’a ouverte et ne peut pas dépasser la fin de la ligne : c’est l’autre type de guillemets qui permet de faire figurer un guillemet dans le texte :

    print "c'est une belle journée"
    print 'elle a dit "bonjour"'

affiche

    c'est une belle journée
    elle a dit "bonjour"

### Assembler du texte

Quatre opérateurs construisent des chaînes plus longues. Le tableau complet se trouve sur la page [Opérateurs de chaînes](./stringoperators.md) ; ce qui compte à la lecture d’une expression, c’est que trois d’entre eux ont deux rôles différents :

|           |                                                                                                      |
|-----------|------------------------------------------------------------------------------------------------------|
| Opérateur | Ce qu’il fait                                                                                        |
| ;         | Concatène toujours. Les nombres sont d’abord convertis en texte.                                     |
| \+        | Concatène si l’un des côtés est une chaîne, additionne si les deux côtés sont des nombres.           |
| &         | Concatène si l’un des côtés est une chaîne, fait un ET bit à bit si les deux côtés sont des nombres. |
| \*        | Répète une chaîne un nombre donné de fois.                                                           |

Le choix dépend du **type** de chaque valeur, pas de son apparence. Une chaîne de chiffres reste une chaîne :

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

affiche

    15
    123
    123

La répétition s’écrit avec la chaîne à gauche et le nombre de répétitions à droite. Écrite dans l’autre sens, c’est une multiplication, et le texte compte pour zéro :

    print "ab" * 3

affiche

    ababab

Un nombre de répétitions inférieur ou égal à zéro donne une chaîne vide.

### Nombres convertis en texte

Quand un nombre est concaténé à une chaîne, il est converti exactement comme le ferait [String](./string.md), en respectant le nombre de décimales réglé dans les Options (douze par défaut) : une valeur calculée peut donc ne pas apparaître avec tous ses chiffres.

### Longueur maximale d’une chaîne

Une chaîne peut contenir jusqu’à 16777216 caractères. Une opération qui produirait une chaîne plus longue signale une erreur, et le résultat est tronqué à cette longueur.

### Comparer du texte

Comparer deux chaînes avec =, \<\>, \<, \>, \<= ou \>= donne une réponse vraie ou fausse plutôt que du texte ; les règles, y compris ce qui se passe quand une chaîne est comparée à un nombre, se trouvent sur la page [Expressions booléennes](./booleanexpressions.md).

### Fonctions qui retournent du texte

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) et [Upper](./upper.md) retournent toutes une chaîne. [Instr](./instr.md), [Length](./length.md) et [Asc](./asc.md) prennent des chaînes mais retournent un nombre.

Certaines fonctions de chaînes acceptent une [expression régulière](./regularexpressions.md) à la place d’un simple texte à rechercher.

### Voir Aussi

[Asc](./asc.md), [Expressions booléennes](./booleanexpressions.md), [Chr](./chr.md), [Expressions](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Expressions régulières](./regularexpressions.md), [Right](./right.md), [String](./string.md), [Constantes chaînes](./stringconstants.md), [Opérateurs de chaînes](./stringoperators.md), [Variables](./variables.md)

### Disponibilité

Présent dans BASIC-256 mais jamais décrit — cette page était vide. Rédigé à partir du code source du [projet de continuation de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
