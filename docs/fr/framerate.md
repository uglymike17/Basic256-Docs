---
title: "FrameRate"
sidebar_label: "FrameRate"
---

## FrameRate (Instruction)

### Format

**framerate** [expression_numérique](./numericexpressions.md)\
**framerate** ( [expression_numérique](./numericexpressions.md) )

### Description

Maintient la boucle dans laquelle elle est écrite à un nombre régulier d’images par seconde.

**framerate** attend que la prochaine image soit *due*, et non pendant une durée fixe. Le temps que la boucle a déjà passé à dessiner est retiré de l’attente au lieu de s’y ajouter : la cadence demandée est donc la cadence obtenue, quelle que soit la complexité de la scène et quelle que soit la vitesse de l’ordinateur. Un programme écrit sur une machine rapide garde sa vitesse sur une machine lente, et ne ralentit que lorsqu’une seule image prend réellement plus que sa part de seconde.

Écrivez-la une seule fois dans la boucle, en général à côté de [Refresh](./refresh.md) :

    fastgraphics
    while true
       clg
       gosub draw
       refresh
       framerate 60
    end while

Le premier **framerate** d’une exécution n’attend pas — il démarre l’horloge. Chacun des suivants attend son tour.

Si une image déborde, c’est-à-dire si elle a pris plus d’un sur la cadence, **framerate** n’essaie pas de rattraper le temps perdu en enchaînant ensuite des images courtes. Il recommence à compter à partir du moment où l’image lente s’est terminée : une image lourde ne coûte donc qu’une image lourde, rien de plus.

**framerate 0** supprime la limite et oublie la mesure du temps : un **framerate** *n* ultérieur repart de ce point. Une cadence nulle ou négative signifie toujours aucune limite.

La cadence n’a pas besoin d’être un nombre entier et peut être modifiée pendant l’exécution du programme. Une cadence plus élevée que ce que la boucle peut atteindre n’a tout simplement aucun effet : **framerate** fixe un maximum, elle ne peut pas rendre rapide une boucle lente.

Comme pour [Pause](./pause.md), l’attente s’interrompt immédiatement si vous appuyez sur le bouton Arrêter.

**framerate** ne se limite pas au dessin. Toute boucle qui doit tourner à une cadence régulière — lire un port, faire avancer une simulation, mettre à jour un affichage — peut l’utiliser.

### FrameRate ou Pause ?

[Pause](./pause.md) attend **pendant** une durée. **framerate** attend **jusqu’à** un instant. Dans une boucle, toute la différence est là :

    pause 1/60          # le dessin d’une image PLUS un soixantième de seconde
    framerate 60        # un soixantième de seconde EN COMPTANT le dessin

Une boucle terminée par **pause** 1/60 tourne donc toujours à moins de soixante fois par seconde, et de plus en plus lentement à mesure que le dessin s’alourdit. Utilisez [Pause](./pause.md) pour attendre une durée donnée, et **framerate** pour faire tourner une boucle à une cadence donnée.

### Exemple

    # soixante images à trente par seconde devraient prendre deux secondes,
    # même si chaque image contient du travail
    framerate 30
    start = msec
    for frame = 1 to 60
       pause 0.005                  # remplace le dessin
       framerate 30
    next frame
    print "60 images ont pris " + ((msec - start) / 1000) + " secondes"

    start = msec
    for frame = 1 to 60
       pause 0.005
       pause 1 / 30                 # la même boucle cadencée avec pause
    next frame
    print "avec pause 1/30 à la place : " + ((msec - start) / 1000) + " secondes"

affichera quelque chose d’approchant

    60 images ont pris 2.0 secondes
    avec pause 1/30 à la place : 2.384 secondes

Les cinq millisecondes de travail de chaque image sont retirées de l’attente dans la première boucle et s’y ajoutent dans la seconde.

### Voir Aussi

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphsize](./graphsize.md), [Msec](./msec.md), [Pause](./pause.md), [Refresh](./refresh.md)

### Historique

|     |                |
|-----|----------------|
| 2.2 | Nouveau dans la version |
