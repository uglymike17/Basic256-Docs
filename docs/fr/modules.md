---
title: "Modules"
sidebar_label: "Modules"
---

## Modules

Un **module** est un fichier source BASIC-256 ordinaire (`.kbs`) contenant des fonctions et des sous-programmes que l’on intègre à un programme avec l’instruction [Include](./include.md). Au lieu de recopier les mêmes routines utilitaires dans chaque programme, on les garde dans un seul fichier que l’on inclut :

    include "math.kbs"

L’`include` a lieu **à la compilation** — quand vous appuyez sur Exécuter, le texte du module est inséré dans votre programme avant son exécution, exactement comme si vous l’aviez tapé vous-même. Tout ce que le module définit (fonctions, sous-programmes et variables qu’il initialise) devient disponible pour le reste du programme.

### Où les modules sont recherchés

Quand vous écrivez `include "math.kbs"`, BASIC-256 cherche le fichier à trois endroits, dans cet ordre :

1. Le chemin exactement tel qu’il est écrit (relatif au programme, ou chemin absolu).
2. À côté du programme BASIC-256 (le dossier de l’exécutable).
3. Le dossier **Modules** fourni avec BASIC-256.

Grâce à la troisième étape, les modules fournis avec BASIC-256 — `math.kbs`, `turtle.kbs` et `toolkit.kbs` — peuvent être inclus par leur simple nom depuis n’importe quel programme, où qu’il soit enregistré. Vos propres modules peuvent être placés dans ce dossier, ou gardés à côté de votre programme et inclus avec un chemin relatif.

Une instruction `include` doit être seule sur sa ligne, et les inclusions peuvent être imbriquées jusqu’à dix niveaux.

### Pourquoi chaque nom a un préfixe {#why-every-name-has-a-prefix}

Chaque fonction et chaque sous-programme d’un module fourni commence par deux lettres et un tiret bas qui désignent le module d’où il vient :

| Préfixe | Module | Exemple |
|--------|--------|---------|
| `ma_` | `math.kbs` | `ma_clamp(x, 0, 255)` |
| `tu_` | `turtle.kbs` | `call tu_forward(100)` |
| `tk_` | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

La raison en est qu’un module inclus n’a pas d’espace de noms propre. Son texte est collé dans votre programme : ses routines et les vôtres partagent donc **une seule liste de noms** — et dans BASIC-256 cette liste contient aussi vos variables, car une fonction et une variable ne peuvent pas porter le même nom. Sans préfixe, chaque routine ajoutée par un module vous prendrait un nom :

- un programme qui inclurait un module définissant `max` ne pourrait pas écrire son propre `max`, ni utiliser `max` comme variable ;
- deux modules voulant chacun une routine `help` ou `reset` ne pourraient jamais être inclus dans le même programme ;
- chaque nouveau module fourni avec BASIC-256 risquerait de casser les programmes qui utilisaient déjà l’un de ses noms.

Un préfixe règle les trois problèmes à la fois. Des noms comme `ma_max` ou `tu_reset` ont peu de chances d’apparaître par hasard dans un programme, les modules ne peuvent pas entrer en conflit entre eux, et de nouveaux modules peuvent être ajoutés plus tard — chacun avec ses deux lettres — sans toucher aux noms des anciens. Cela rend aussi un programme plus lisible : `ma_lerp` indique d’un coup d’œil que la routine ne fait pas partie du langage, et de quel `include` elle vient.

Si vous écrivez vos propres modules, suivez la même règle : choisissez un préfixe court qu’aucun module fourni n’utilise, et placez-le devant chaque routine et chaque variable globale que le module définit.

### Demander à un module ce qu’il contient

Chaque module fourni a une routine d’aide qui affiche son contenu dans la fenêtre de [sortie texte](./textoutputwindow.md) :

    include "math.kbs"
    call ma_help()

| Module | Routine d’aide |
|--------|--------------|
| `math.kbs` | `call ma_help()` |
| `turtle.kbs` | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### Le module math

`math.kbs` ajoute des utilitaires mathématiques courants qui s’appuient sur les fonctions intégrées du langage ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) et les autres). L’inclure rend toutes ses fonctions disponibles :

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- longueur de l’hypoténuse
    print ma_clamp(15, 0, 10)       # 10  -- limiter à un intervalle
    print ma_randint(1, 6)          # un lancer de dé au hasard, de 1 à 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- passer de 0..10 à 0..100

**Utilitaires pour les tableaux**

| Fonction | Rôle |
|-----------------------------|-----------------------------------------------|
| `ma_sumarr(a)` | somme de tous les éléments du tableau *a* |
| `ma_avgarr(a)` | moyenne arithmétique du tableau *a* |
| `ma_minarr(a)` | plus petit élément du tableau *a* |
| `ma_maxarr(a)` | plus grand élément du tableau *a* |

**Utilitaires pour les valeurs simples**

| Fonction | Rôle |
|-----------------------------|-----------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | la plus petite / la plus grande de deux valeurs |
| `ma_hypot(a, b)` | longueur de l’hypoténuse, `sqrt(a*a + b*b)` |
| `ma_dist(x1, y1, x2, y2)` | distance entre les points (*x1*, *y1*) et (*x2*, *y2*) |
| `ma_clamp(x, lo, hi)` | *x* limité à l’intervalle *lo* .. *hi* |
| `ma_wrap(x, lo, hi)` | *x* ramené cycliquement dans *lo* <= *x* < *hi*, par exemple `ma_wrap(angle, 0, 2 * pi)` |
| `ma_lerp(a, b, t)` | interpolation linéaire : *a* pour *t* = 0, *b* pour *t* = 1 |
| `ma_map(x, a1, a2, b1, b2)` | *x* converti de l’intervalle *a1* .. *a2* vers *b1* .. *b2* |
| `ma_sign(x)` | -1, 0 ou 1 selon que *x* est négatif, nul ou positif |
| `ma_fmod(a, b)` | reste décimal de *a* / *b* ; garde la partie fractionnaire, a le signe de *a* |
| `ma_cbrt(x)` | racine cubique, définie aussi pour *x* négatif |
| `ma_atan2(y, x)` | angle du point (*x*, *y*) en radians, d’un peu plus de -pi à pi — attention à l’ordre (*y*, *x*) |

**Nombres aléatoires**

| Fonction | Rôle |
|-----------------------------|-----------------------------------------------|
| `ma_randint(lo, hi)` | entier aléatoire de *lo* à *hi* inclus |
| `ma_gaussian(mean, sd)` | nombre aléatoire suivant une loi normale de moyenne et d’écart type donnés |

### Le module turtle

`turtle.kbs` ajoute une tortue : un crayon imaginaire que l’on dirige avec des instructions comme *avance* et *tourne à droite*, plutôt qu’en calculant des coordonnées.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

Toutes ses commandes commencent par `tu_`. Voir [Graphisme tortue](./turtle.md) pour la liste complète.

### Le module toolkit

`toolkit.kbs` dessine sur la sortie graphique des éléments d’interface au style classique — boutons, cases à cocher, boutons radio, curseurs, champs à flèches, onglets, cadres de groupe, zones de dessin et champs de texte d’une ligne — chacun accompagné d’une fonction de test qui indique à votre programme si un clic de souris l’a touché.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Click me", 0)

Toutes ses routines commencent par `tk_`. Voir [Boîte à outils d’interface](./toolkit.md) pour la liste complète et un exemple détaillé.

### Programmes écrits pour la 2.3.0

Dans BASIC-256 2.3.0, les routines des modules n’avaient pas de préfixe (`clamp`, `hypot`, `randint`) ou un préfixe d’une seule lettre (`t_forward`, `t_right`). Un programme écrit pour cette version s’arrête sur une erreur au premier ancien nom qu’il appelle. Pour le mettre à jour, placez `ma_` devant les noms du module math et remplacez `t_` par `tu_` pour la tortue. Deux noms du module math ont changé au-delà du préfixe : `remap` s’appelle désormais `ma_map`, et `fround` a disparu — la fonction intégrée [Round](./round.md) fait le même travail, `round(x, 2)`.

### Voir Aussi

[Graphisme tortue](./turtle.md), [Boîte à outils d’interface](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Program Syntax](./programsyntax.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. La bibliothèque de modules fournie fait partie du [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256). Les préfixes des modules, les routines d’aide et `toolkit.kbs` ont été ajoutés dans BASIC-256 2.3.1.
