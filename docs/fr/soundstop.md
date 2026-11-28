---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Instruction)

### Format

**soundstop** *lecteur#*

### Description

Arrête la lecture d’une instance de son, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md). Contrairement à [SoundPause](./soundpause.md), la position de lecture n’est pas conservée — rejouer l’instance la fait repartir du début.

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # repart du début

### Voir Aussi

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
