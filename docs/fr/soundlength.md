---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Fonction)

### Format

**soundlength**\
**soundlength** ( *lecteur#* )

retourne une [expression_décimale](./floatexpressions.md)

### Description

Retourne la longueur (durée) d’un son, en secondes.

- **soundlength** sans argument retourne la longueur du dernier son joué.
- **soundlength(** *lecteur#* **)** retourne la longueur d’une instance de son précise, *lecteur#* étant l’identifiant entier retourné par [SoundPlayer](./soundplayer.md).

Pour certains médias, la durée n’est pas disponible dès le début de la lecture ; dans ce cas, l’interpréteur attend un court instant (jusqu’à deux secondes) que le média la fournisse.

### Exemple

    soundplay "song.mp3"
    print "ce morceau dure " + soundlength + " secondes"

### Voir Aussi

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
