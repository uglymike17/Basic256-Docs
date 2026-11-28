---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Fonction)

### Format

**soundid**

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne l’identifiant du dernier son joué. C’est le même identifiant que celui retourné par [SoundPlayer](./soundplayer.md), mais il permet de récupérer l’identifiant d’un son lancé avec l’instruction plus simple [SoundPlay](./soundplay.md), afin de pouvoir ensuite le désigner avec [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) et les autres fonctions qui prennent un *lecteur#*.

### Exemple

    soundplay "song.mp3"
    music = soundid          # récupère l’identifiant du son qui vient de démarrer
    pause 2.0
    print soundposition(music)
    soundstop music

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
