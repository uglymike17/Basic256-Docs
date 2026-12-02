---
title: "Déboguer dans l'IDE"
sidebar_label: "Déboguer dans l'IDE"
---

## Déboguer dans l'IDE

Quand un programme ne fait pas ce que tu attends, le débogueur de l'IDE te permet de le regarder travailler. Il exécute le programme ligne par ligne, met en évidence la ligne qui va s'exécuter et montre chaque variable dans la fenêtre Suivi de variables à mesure qu'elle change.

### Le menu Exécuter

| Commande | Touche | Ce qu'elle fait |
|-----------------------------------|-----------|--------------------------------------------------------|
| Exécuter | F5 | exécute le programme normalement |
| Déboguer | Ctrl+F5 | lance le programme dans le débogueur, arrêté avant sa première ligne |
| Pas à pas | F11 | exécute une ligne et s'arrête de nouveau |
| Pas à pas principal | F10 | exécute toute la ligne, avec chaque GOSUB, sous-programme ou fonction qu'elle appelle, et s'arrête sur la ligne suivante |
| Pas à pas sortant | Maj+F11 | continue jusqu'à ce que le GOSUB, le sous-programme ou la fonction où se trouve le programme soit revenu |
| Exécuter jusqu'à | Ctrl+F11 | continue jusqu'au prochain point d'arrêt |
| Pause | F6 | arrête un programme en cours à la prochaine ligne qu'il atteint |
| Stop | Maj+F5 | termine le programme |
| Supprimer tous les points d'arrêt | | retire tous les points d'arrêt du programme |

Déboguer, Pas à pas, Exécuter jusqu'à, Pause et Stop se trouvent aussi dans la barre d'outils principale. Pas à pas principal et Pas à pas sortant se trouvent seulement dans le menu Exécuter.

### Points d'arrêt

Clique dans la bande grise à côté d'un numéro de ligne pour poser un point d'arrêt : un point rouge apparaît, et **Exécuter jusqu'à** s'arrête juste avant que cette ligne s'exécute. Clique de nouveau sur le point pour le retirer. Les points d'arrêt se posent avant une exécution et pendant que le débogueur est arrêté, mais pas pendant une exécution normale.

### Pas à pas, Pas à pas principal et Pas à pas sortant

Les trois commandes pas à pas ne diffèrent que par ce qu'elles font d'un [Gosub](./gosub.md), d'un appel à un sous-programme avec [Call](./call.md) ou d'une [Function](./function.md) :

- **Pas à pas** y entre et s'arrête sur sa première ligne.
- **Pas à pas principal** exécute toute la ligne, avec tout ce qu'elle appelle, et s'arrête sur la ligne suivante.
- **Pas à pas sortant** continue jusqu'à ce que le GOSUB, le sous-programme ou la fonction où se trouve le programme soit revenu, et s'arrête de nouveau sur la ligne qui l'a appelé, pour que tu voies ce que devient le résultat. On ne peut le choisir que quand le programme est arrêté à l'intérieur de l'un d'eux.

Comment ça marche : le débogueur compte à quelle profondeur le programme se trouve dans les appels. Chaque GOSUB, chaque CALL et chaque appel de fonction ajoute un, et chaque RETURN (ou END SUBROUTINE, END FUNCTION) en retire un ; le programme principal est à la profondeur 0. Quand tu appuies sur **Pas à pas principal**, le débogueur note la profondeur où il est arrêté et continue jusqu'à une ligne à cette profondeur ou moins. **Pas à pas sortant** continue jusqu'à une ligne à une profondeur plus petite. Comme seule la profondeur compte, cela marche aussi avec une fonction qui s'appelle elle-même : un Pas à pas principal sur une ligne qui l'appelle exécute tous les appels à l'intérieur, quel que soit leur nombre. Un Pas à pas principal sur la dernière ligne d'une fonction revient à la ligne qui l'a appelée, exactement comme Pas à pas sortant.

Les deux s'arrêtent quand même sur un point d'arrêt ou une erreur en chemin, et ils avancent à la vitesse de débogage réglée dans les préférences, comme **Exécuter jusqu'à**.

    total = 0
    for i = 1 to 3
       total = total + square(i)
    next i
    print total
    end

    function square(n)
       return n * n
    end function

Lance-le avec **Déboguer** et appuie sur **Pas à pas** jusqu'à ce que la ligne 3 soit en surbrillance, puis une fois de plus sur **Pas à pas** : le débogueur entre dans square et s'arrête sur return n * n. Appuie sur **Pas à pas sortant** et il est de retour sur la ligne 3, où le résultat est ajouté à total. Si tu appuies plutôt sur **Pas à pas principal** sur la ligne 3, square s'exécute sans s'arrêter et le débogueur s'arrête sur la ligne 4.

### La fenêtre Suivi de variables

**Affichage ▸ Suivi de variables** l'affiche. Chaque variable a une ligne de trois colonnes :

- **Niveau - Nom** : le niveau 0 est le programme principal. Les variables d'une [Function](./function.md) ou d'une [Subroutine](./subroutine.md) ont le niveau 1, celles d'une fonction appelée depuis celle-ci le niveau 2, et ainsi de suite ; elles disparaissent quand elle se termine.
- **Ty** : **I** entier, **F** flottant, **S** chaîne, **A** tableau, **M** map, **REF** une variable passée avec [Ref](./ref.md).
- **Valeur** : un tableau montre sa taille, comme [3] ou [10,4], et une map le nombre de ses clés ; clique sur la flèche devant pour voir les éléments.

Pour que la fenêtre reste rapide, un tableau ou une map montre ses 1000 premiers éléments, suivis d'une ligne qui indique combien il en reste, et une chaîne montre ses 1000 premiers caractères.

Pendant une exécution normale, la fenêtre n'est pas mise à jour. L'instruction [VariableWatch](./variablewatch.md) y affiche une variable pendant que le programme tourne sans le débogueur, ce qui est pratique dans la boucle d'un jeu, où le pas à pas serait trop lent.

### Vitesse de débogage

**Édition ▸ Préférences** a un curseur **Vitesse de débogage** dans son onglet **Utilisateur**. Il règle la façon dont **Exécuter jusqu'à** avance vers un point d'arrêt. Partout sauf à l'extrémité **Rapide**, il met chaque ligne en évidence pendant qu'elle s'exécute et attend un peu après chacune, pour que tu puisses suivre le programme. À l'extrémité **Rapide**, **Exécuter jusqu'à** va à pleine vitesse et la fenêtre Suivi de variables est mise à jour quand le programme s'arrête. C'est le réglage à choisir quand beaucoup de travail précède un point d'arrêt, comme le dessin d'une fractale.

### Pause

**Pause** arrête un programme en cours à la prochaine ligne qu'il atteint, qu'il ait été lancé avec **Exécuter** ou avec **Déboguer**. À partir de là, c'est une exécution dans le débogueur : la fenêtre Suivi de variables se remplit avec toutes les variables, et tu peux avancer pas à pas, poser des points d'arrêt, exécuter jusqu'à l'un d'eux ou arrêter. C'est le moyen le plus rapide de savoir où un programme tourne en rond dans une boucle.

### Quand le programme s'arrête sur une erreur

Dans une exécution dans le débogueur, une erreur ne termine pas le programme tout de suite. Le programme s'arrête sur la ligne de l'erreur, qui est mise en évidence, et la barre d'état indique qu'il s'est arrêté sur une erreur ; tu peux ainsi regarder d'abord les variables qui y ont mené. Appuie sur **Stop** pour terminer l'exécution. Les erreurs interceptées avec [Try](./try.md) ou [OnError](./onerror.md) sont traitées comme d'habitude, et une exécution normale se termine toujours sur une erreur.

### Un programme qui cache l'éditeur

Un programme peut cacher l'éditeur de code avec [EditVisible](./editvisible.md) 0. Chaque fois que le débogueur s'arrête, sur un point d'arrêt, après un pas, sur une pause ou une erreur, l'éditeur de code réapparaît avec en vue la ligne où il s'est arrêté.

### Fichiers inclus

Le débogueur ne parcourt que le programme principal. Le code d'un fichier ajouté avec [Include](./include.md) s'exécute sans s'arrêter, même sur ses points d'arrêt, et une **Pause** prend effet une fois le programme revenu dans le programme principal.

### Exemple

Ce programme devrait afficher la moyenne de cinq notes, 79.8, mais il affiche 17.6 :

    scores = {72, 85, 90, 64, 88}
    for i = 0 to 4
       total = 0
       total = total + scores[i]
    next i
    print "Average: " + total / 5

Lance-le avec **Déboguer** et appuie quelques fois sur **Pas à pas** en surveillant total dans la fenêtre Suivi de variables. À chaque tour de boucle, la ligne 3 remet total à 0 ; à la fin il ne contient donc que la dernière note, et 88 / 5 font 17.6. Déplacer total = 0 au-dessus du for corrige le problème.

### Voir Aussi

[Commandline](./commandline.md), [EditVisible](./editvisible.md), [Include](./include.md), [OnError](./onerror.md), [Ref](./ref.md), [Try](./try.md), [VariableWatch](./variablewatch.md)

### Disponibilité

La pause, l'arrêt sur une erreur, Exécuter jusqu'à à pleine vitesse, le retour de l'éditeur quand le débogueur s'arrête, Pas à pas principal et Pas à pas sortant font partie du [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256) et ont été ajoutés dans BASIC-256 2.3.3.
