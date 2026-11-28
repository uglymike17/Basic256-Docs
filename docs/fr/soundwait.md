---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Instruction)

### Format

**soundwait**\
**soundwait** *lecteur#*

### Description

Bloque le programme jusqu’à la fin de la lecture du son, tout en maintenant l’application (et la boucle d’événements du système sonore) active — vous entendez donc le son jusqu’au bout.

- **soundwait** sans argument attend la fin du dernier son joué.
- **soundwait** *lecteur#* attend la fin d’une instance de son précise, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).

Une solution de repli indépendante du moteur audio est `pause soundlength`, qui suspend le programme pendant la durée de l’extrait pendant que le lecteur le joue en arrière-plan.

### Exemple

    soundplay "song.mp3"
    print "en attente de la fin du morceau..."
    soundwait
    print "terminé."

### Voir Aussi

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
