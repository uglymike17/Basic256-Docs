---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Instruction)

### Format

**soundseek** *lecteur#*, *position*

### Description

Déplace la position de lecture d’une instance de son à *position* secondes du début. *lecteur#* est l’identifiant entier retourné par [SoundPlayer](./soundplayer.md) ; *position* est une [expression_numérique](./numericexpressions.md) en secondes (les fractions sont permises).

Pour certains médias, il n’est pas possible de se déplacer dans le son dès le début de la lecture ; dans ce cas, l’interpréteur attend un court instant (jusqu’à deux secondes) que ce soit possible.

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # saute à 30 secondes
    print soundposition(music)

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
