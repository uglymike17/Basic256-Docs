---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Instruction)

### Format

**soundplay** *nom_fichier*\
**soundplay** *url*\
**soundplay** *ressource*\
**soundplay** *lecteur#*\
**soundplay** [tableau\[](./arrays.md)\]\
**soundplay** [{ fréquence1, durée1, fréquence2, durée2, ... }](./lists.md)

### Description

Crée une instance de son, la démarre et rend la main immédiatement, sans attendre la fin de la lecture. Elle accepte quatre types d’arguments :

1. une chaîne *ressource* obtenue avec [SoundLoad](./soundload.md) — joue les données déjà en mémoire
2. un simple *nom_fichier* ou une *url* — le média est lu directement depuis le disque ou le réseau
3. un *lecteur#* obtenu avec [SoundPlayer](./soundplayer.md) — démarre (ou relance, s’il est en pause) cette instance existante
4. un tableau ou une liste de paires fréquence/durée — joue des sons générés (voir [Sound](./sound.md))

[Sound](./sound.md) est la version bloquante de **soundplay** — mêmes arguments, mais elle attend la fin de la lecture avant d’exécuter la ligne suivante.

**Remarque :** chaque **soundplay** avec un argument chaîne crée une *nouvelle* instance de son avec un nouvel identifiant. Appelée dans une boucle, les instances s’accumulent — jusqu’à 100, après quoi l’erreur ERROR_TOOMANYSOUNDS est déclenchée. Jouer via le *lecteur#* d’un [SoundPlayer](./soundplayer.md) réutilise au contraire la même instance.

### Exemple

    res$ = soundload("bounce.mp3")
    soundplay res$          # rend la main immédiatement
    print "lecture en cours..."
    soundwait               # attend la fin du son

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
