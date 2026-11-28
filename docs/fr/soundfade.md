---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Instruction)

### Format

**soundfade** *lecteur#*, *volume*, *secondes*\
**soundfade** *lecteur#*, *volume*, *secondes*, *délai*\
**soundfade** *ressource*, *volume*, *secondes*, *délai*

### Description

Modifie progressivement le volume d’un son jusqu’à un nouveau *volume* cible en *secondes* secondes, en attendant éventuellement *délai* secondes avant le début du fondu. *secondes* et *délai* sont exprimés en secondes et peuvent être fractionnaires.

- *lecteur#* est l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).
- *ressource* est un identifiant obtenu avec [SoundLoad](./soundload.md) ; le fondu est programmé et appliqué la prochaine fois que cette ressource est jouée.
- *volume* est le niveau cible, de 0 (silence) à 10 (maximum) ; les valeurs hors de cet intervalle sont ramenées à ses bornes.

Si *secondes* et *délai* sont tous deux inférieurs à environ 25 ms, le changement est appliqué immédiatement, exactement comme avec [SoundVolume](./soundvolume.md). Avec la forme à trois arguments, le fondu commence sans délai.

### Exemple

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # monte au maximum en 3 secondes
    # ... plus tard ...
    soundfade music, 0, 2.0, 5.0    # après 5 s, s’éteint en 2 s

### Voir Aussi

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
