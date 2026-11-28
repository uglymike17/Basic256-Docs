---
title: "Opérateurs de chaînes"
sidebar_label: "Opérateurs de chaînes"
---

#### Opérateurs de chaînes

Les opérateurs de chaînes réalisent une opération appelée concaténation. La concaténation consiste à mettre bout à bout deux chaînes ou plus pour former une chaîne plus longue.

| Opérateurs de chaînes |               |         |                                                                                                                          |
|-----------------------|---------------|---------|--------------------------------------------------------------------------------------------------------------------------|
| Opérateur             | Nom           | Exemple | Commentaires                                                                                                             |
| ;                     | Concaténation | a ; b   | Concatène toujours (convertit les nombres en chaînes)<sup>2</sup>                                                        |
| \+                    | Concaténation | a + b   | Ajoute b à la fin de a (si a ou b (ou les deux) ne sont pas des nombres, voir [IsNumeric](./isnumeric.md)). <sup>2</sup> |
| &                     | Concaténation | a & b   | Ajoute b à la fin de a (si a ou b (ou les deux) ne sont pas des nombres, voir [IsNumeric](./isnumeric.md)). <sup>3</sup> |
| \*                    | Répétition    | a \* i  | Répète la chaîne a, i fois (i entier). Si i \<= 0, une chaîne vide est retournée.                                        |

### Historique

|         |                                                         |
|---------|---------------------------------------------------------|
| 2.0.0.0 | Ajout de la répétition de chaîne avec l’opérateur ‘\*’. |
