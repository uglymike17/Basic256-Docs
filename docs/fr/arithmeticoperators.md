---
title: "Opérateurs arithmétiques"
sidebar_label: "Opérateurs arithmétiques"
---

#### Opérateurs arithmétiques

Les opérateurs arithmétiques sont tout simplement les opérations du calcul élémentaire sur les nombres entiers et à virgule flottante.

| Opérateurs arithmétiques |                  |         |                                                                                                                                                                                                                                                                                              |
|--------------------------|------------------|---------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Opérateur                | Nom              | Exemple | Commentaires                                                                                                                                                                                                                                                                                 |
| \+                       | Addition         | a + b   | Additionne deux valeurs numériques. Si les deux sont entières, le résultat est un entier. Si l’une ou les deux sont des nombres à virgule flottante, le résultat est à virgule flottante. Si l’une ou les deux valeurs sont des chaînes, l’opérateur plus concatène les chaînes.<sup>2</sup> |
| \-                       | Soustraction     | a - b   | Soustrait deux valeurs numériques. Si les deux sont entiers et que l’opération ne déborde pas, le résultat est un entier ; sinon, le résultat est un nombre à virgule flottante.                                                                                                             |
| \*                       | Multiplication   | a \* b  | Multiplie les deux nombres. Si les deux sont entiers et que l’opération ne déborde pas, le résultat est un entier ; sinon, le résultat est un nombre à virgule flottante.                                                                                                                    |
| /                        | Division         | a / b   | Retourne, sous forme de nombre à virgule flottante, le nombre de fois que b est contenu dans a.                                                                                                                                                                                              |
| \\                       | Division entière | a \\ b  | Retourne le nombre entier de fois que b est contenu dans a.                                                                                                                                                                                                                                  |
| %                        | Modulo           | a % b   | Retourne le reste de la division entière de a par b.                                                                                                                                                                                                                                         |
| mod                      | Modulo           | a mod b | Retourne le reste de la division entière de a par b. Forme en toutes lettres de `%`.                                                                                                                                                                                                         |

### Historique

|         |                                                     |
|---------|-----------------------------------------------------|
| 2.0.0.0 | Ajout de ‘mod’ comme synonyme de modulo.            |
| 2.2     | ‘mod’ peut s’écrire en majuscules ou en minuscules. |
