---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (Fonction)

**Obsolète.** Les instructions WAV sont obsolètes. À l’exécution, un avertissement s’affiche — `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`. Utilisez plutôt [SoundState](./soundstate.md).

### Format

**wavstate**\
**wavstate** ( )

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne l’état de lecture du fichier audio actuellement chargé par [WAVplay](./wavplay.md).

|      |             |
|------|-------------|
| État | Description |
| 0    | Arrêté      |
| 1    | En lecture  |
| 2    | En pause    |

### Voir Aussi

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Historique

|         |                         |
|---------|-------------------------|
| 1.1.1.3 | Nouveau dans la version |
