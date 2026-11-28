---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Fonction)

### Format

**soundstate** ( *lecteur#* )

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne l’état de lecture d’une instance de son. *lecteur#* est l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).

| Valeur | Signification |
|--------|-------------------------------|
| 0 | arrêté (ou lecture terminée) |
| 1 | en cours de lecture |
| 2 | en pause |

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "lecture terminée"

### Voir Aussi

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
