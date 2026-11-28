---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Instruction)

### Format

**soundvolume** *lecteur#*, *volume*\
**soundvolume** *ressource*, *volume*

### Description

Règle le volume d’un son en particulier, sans modifier les autres sons ni le volume général [Volume](./volume.md). *volume* va de 0 (silence) à 10 (volume maximal) ; les valeurs hors de cet intervalle sont ramenées à ses bornes.

- **soundvolume** *lecteur#*, *volume* — règle le volume d’une instance de son précise, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).
- **soundvolume** *ressource*, *volume* — règle le volume par défaut d’une ressource chargée avec [SoundLoad](./soundload.md) ; chaque lecture ultérieure de cette ressource commence à ce volume. Si aucune ressource ne porte cet identifiant, l’erreur ERROR_SOUNDRESOURCE est déclenchée.

### Exemple

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # les prochaines lectures de cette ressource seront douces
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # cette instance seulement

### Voir Aussi

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
