---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Fonction)

### Format

**soundplayer** ( *nom_fichier* )\
**soundplayer** ( *url* )\
**soundplayer** ( *ressource* )\
**soundplayer** ( [tableau\[](./arrays.md)\] )

retourne une [expression_entière](./integerexpressions.md)

### Description

Construit une instance de son **sans la démarrer** et retourne son *lecteur#*. C’est l’identifiant nécessaire chaque fois que l’on veut désigner un son précis par la suite — [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) et les autres prennent toutes cet identifiant entier.

Contrairement à [SoundPlay](./soundplay.md) avec un argument chaîne (qui crée une nouvelle instance à chaque appel), un lecteur est une instance unique et réutilisable : le démarrer, le mettre en pause ou l’arrêter concerne toujours le même son.

### Exemple

    music = soundplayer("song.mp3")
    soundplay music         # le démarre
    pause 2.0
    soundpause music        # le met en pause
    pause 1.0
    soundplay music         # reprend là où il s’était arrêté
    soundwait music         # attend la fin

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
