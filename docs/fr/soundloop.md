---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Instruction)

### Format

**soundloop** *lecteur#*, *nombre*\
**soundloop** *ressource*, *nombre*\
**soundloop** *nombre*

### Description

Définit le nombre de fois qu’un son sera joué.

- **soundloop** *lecteur#*, *nombre* — définit le nombre de répétitions d’une instance de son, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).
- **soundloop** *ressource*, *nombre* — définit le nombre de répétitions par défaut d’une ressource chargée avec [SoundLoad](./soundload.md) ; chaque lecture ultérieure de cette ressource utilise ce nombre.
- **soundloop** *nombre* — s’applique au dernier son joué.

Un *nombre* de 1 joue le son une fois (valeur par défaut). Un nombre de 2 le joue deux fois, et ainsi de suite. Un nombre de **0 répète le son indéfiniment**, jusqu’à ce qu’il soit arrêté avec [SoundStop](./soundstop.md).

Définissez le nombre de répétitions avant de lancer la lecture (ou sur une ressource avant qu’elle soit jouée).

### Exemple

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # boucle sans fin
    soundplay beat
    pause 10.0
    soundstop beat

### Voir Aussi

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
