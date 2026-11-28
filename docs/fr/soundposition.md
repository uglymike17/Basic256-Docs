---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Fonction)

### Format

**soundposition** ( *lecteur#* )

retourne une [expression_décimale](./floatexpressions.md)

### Description

Retourne la position de lecture actuelle d’une instance de son, en secondes. *lecteur#* est l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "nous en sommes à " + soundposition(music) + " secondes"

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
