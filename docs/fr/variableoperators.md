---
title: "Opérateurs de variables"
sidebar_label: "Opérateurs de variables"
---

#### Opérateurs de variables

La plupart des opérateurs travaillent sur une ou deux expressions (entiers, nombres décimaux, chaînes et valeurs booléennes), mais quelques opérateurs agissent spécifiquement sur les variables, les tableaux et les éléments de tableaux. Ces opérateurs modifient directement la valeur stockée dans une variable.

| Opérateurs de variables |                                    |             |                                                                                                                                                                                  |
|-------------------------|------------------------------------|-------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Opérateur               | Nom                                | Exemple     | Commentaires                                                                                                                                                                     |
| =                       | Affecter une valeur à une variable | a = 9       |                                                                                                                                                                                  |
|                         |                                    | z = “Hola.” |                                                                                                                                                                                  |
|                         |                                    | q\$ = 9.9   |                                                                                                                                                                                  |
| +=                      | Ajouter à une variable             | a += 7      | Identique à a = a + 7                                                                                                                                                            |
|                         | Concaténer à une variable          | f += “.”    | Identique à f = f + “.”                                                                                                                                                          |
| -=                      | Soustraire d’une variable          | a -= 9      | Identique à a = a - 9                                                                                                                                                            |
| \*=                     | Multiplier une variable            | a \*= 2     | Identique à a = a \* 2                                                                                                                                                           |
| /=                      | Diviser une variable               | a /= 8      | Identique à a = a / 8                                                                                                                                                            |
| &=                      | Et bit à bit dans une variable     | a &= 12     | Identique à a = a & 12. Si l’une des valeurs n’est pas un nombre, l’esperluette concatène : s\$ &= "x" ajoute donc du texte à une chaîne.                                        |
| ;=                      | Concaténer à une variable          | f\$ ;= 9    | Identique à f\$ = f\$ ; 9. Concatène toujours, en convertissant les nombres en chaînes.                                                                                          |
| ++                      | Incrémentation préfixée            | ++a         | Incrémente la variable (lui ajoute un) et retourne la valeur après l’incrémentation. (S’applique UNIQUEMENT aux variables numériques ou aux éléments de tableaux.)               |
| ++                      | Incrémentation suffixée            | a++         | Retourne la valeur de la variable, puis l’incrémente de un pour la prochaine fois qu’on y accède. (S’applique UNIQUEMENT aux variables numériques ou aux éléments de tableaux.)  |
| --                      | Décrémentation préfixée            | --a         | Décrémente la variable (lui retire un) et retourne la valeur après la décrémentation. (S’applique UNIQUEMENT aux variables numériques ou aux éléments de tableaux.)              |
| --                      | Décrémentation suffixée            | a--         | Retourne la valeur de la variable, puis la décrémente de un pour la prochaine fois qu’on y accède. (S’applique UNIQUEMENT aux variables numériques ou aux éléments de tableaux.) |
| [fill](./fill.md)       | Remplissage de tableau             | a fill 99   | Remplit un tableau (préalablement dimensionné avec [dim](./dim.md)) avec une seule valeur (expression chaîne ou numérique).                                                      |
