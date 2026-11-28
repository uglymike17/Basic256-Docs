---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Instruction)

### Format

**soundplayeroff** *lecteur#*\
**soundplayeroff**

### Description

Transforme un lecteur créé avec [SoundPlayer](./soundplayer.md) en son ordinaire : il est arrêté puis libéré, et il est donc nettoyé automatiquement comme n’importe quel son terminé, au lieu d’être conservé pour être réutilisé. *lecteur#* est l’identifiant entier retourné par [SoundPlayer](./soundplayer.md) ; sans argument, c’est le dernier son joué qui est utilisé.

Utilisez cette instruction pour libérer un lecteur dont vous n’avez plus besoin sans arrêter tout le système sonore (à comparer avec le code 3 de [SoundSystem](./soundsystem.md), qui libère tout).

### Exemple

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # arrête et libère ce lecteur

### Voir Aussi

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
