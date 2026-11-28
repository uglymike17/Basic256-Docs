---
title: "Noise"
sidebar_label: "Noise"
---

## Noise (Fonction)

### Format

**noise** ( [x](./numericexpressions.md) )\
**noise** ( [x](./numericexpressions.md) , [y](./numericexpressions.md) )

### Description

Retourne une valeur lisse et reproductible comprise entre -1 et 1, tirée d’un champ de bruit OpenSimplex. Donnez-lui un nombre pour une valeur prise le long d’une ligne, ou deux pour une valeur prise sur un plan.

Noise n’est pas [rand](./rand.md). Rand donne une valeur sans rapport avec la précédente à chaque appel, et par principe jamais deux fois la même à la suite. Noise est un paysage qui existe déjà : la même coordonnée donne toujours la même valeur, et des coordonnées voisines donnent des valeurs voisines. C’est ce qui le rend utile pour les reliefs, les nuages, les textures, les chemins sinueux et tout ce qui doit paraître naturel plutôt que désordonné.

Le pas entre deux coordonnées détermine la vitesse à laquelle la valeur change. De petits pas comme 0.01 varient lentement et donnent des formes larges et ondulantes ; de grands pas comme 5 tombent loin les uns des autres dans le champ et donnent des valeurs sans lien visible entre elles.

Le champ est fixé par [seed](./seed.md). Avec la même graine, vous obtenez le même paysage à chaque exécution, ce qui est utile tant que vous travaillez encore sur un programme. Sans graine, le paysage change à chaque exécution, exactement comme avec [rand](./rand.md).

La valeur s’approche de -1 et de 1 sans jamais tout à fait les atteindre : un court échantillon ne couvrira donc pas tout l’intervalle. Pour une valeur de 0 à 1, utilisez `(noise(x)+1)/2`.

La forme à une dimension n’est pas le champ à deux dimensions lu le long de y=0. OpenSimplex n’a pas de forme à une dimension propre : **noise(x)** parcourt donc une ligne du plan volontairement inclinée par rapport à la grille — lire en suivant exactement un axe traverserait le champ selon un angle répétitif, et la régularité se verrait.

### Exemple

    # un paysage ondulant dessiné sur toute la fenêtre graphique
    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (noise(x * 0.01) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

### Exemple deux

    # la même coordonnée donne toujours la même valeur
    seed 42
    print noise(3.75)
    print noise(3.75)
    print noise(3.75, 0)

affichera

    0.06553833932
    0.06553833932
    -0.84611207247

### Exemple trois - plus de détails avec les octaves

**noise** donne une seule octave : une couche lisse avec un seul niveau de détail. Les vrais paysages ont des détails à plusieurs échelles à la fois — de larges collines, de plus petites bosses dessus, et des aspérités sur celles-ci. On obtient cela en additionnant plusieurs couches de bruit, chacune deux fois plus fine et deux fois moins forte que la précédente. C’est ce qu’on appelle un mouvement brownien fractionnaire, et c’est une courte boucle plutôt qu’une fonction intégrée au langage :

    function fbm(x, octaves)
       # additionne des couches de bruit, chacune deux fois moins forte et deux fois plus détaillée
       total = 0
       amplitude = 1
       frequency = 1
       maxvalue = 0
       for octave = 1 to octaves
          total = total + noise(x * frequency) * amplitude
          maxvalue = maxvalue + amplitude
          amplitude = amplitude * 0.5
          frequency = frequency * 2
       next octave
       # diviser par l’intensité totale garde le résultat entre -1 et 1
       return total / maxvalue
    end function

    seed 42
    graphsize 300, 300
    clg
    color black
    for x = 0 to graphwidth-1
       h = (fbm(x * 0.005, 5) + 1) / 2
       rect x, graphheight - h * graphheight, 1, h * graphheight
    next x
    refresh

Deux nombres déterminent le résultat. **octaves** est le nombre de couches à additionner — quatre ou cinq suffisent en général, et chaque couche supplémentaire apporte moins que la précédente. Le 0.5 est la *persistance*, la part d’intensité que chaque couche garde de la précédente : en dessous de 0.5 on obtient des formes lisses et arrondies, au-dessus des formes rugueuses et déchiquetées.

La même boucle fonctionne avec la forme à deux dimensions — utilisez `noise(x * frequency, y * frequency)` et transmettez les deux coordonnées.

### Voir Aussi

[Rand](./rand.md), [Seed](./seed.md)

### Historique

|       |                |
|-------|----------------|
| 2.1.2 | Nouveau dans la version |
