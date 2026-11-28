---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Instruction)

### Format

**soundpause** *lecteur#*

### Description

Met en pause la lecture d’une instance de son, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md). La position de lecture est conservée ; la lecture reprend au même endroit avec **soundplay** *lecteur#*.

Il n’existe pas d’instruction « reprendre » séparée — [SoundPlay](./soundplay.md) avec un *lecteur#* démarre un lecteur arrêté ou relance un lecteur en pause.

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # fige la lecture
    pause 1.0
    soundplay music      # reprend là où elle s’était arrêtée

### Voir Aussi

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
