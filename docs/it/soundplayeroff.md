---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Istruzione)

### Formato

**soundplayeroff** *player#*\
**soundplayeroff**

### Descrizione

Ritrasforma un player creato con [SoundPlayer](./soundplayer.md) in un suono normale: viene fermato e poi rilasciato, così viene ripulito automaticamente come qualunque suono finito, invece di essere tenuto in vita per un uso successivo. *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md); senza argomento viene usato l'ultimo suono suonato.

Usala per liberare un player che non ti serve più senza spegnere tutto il sistema audio (confronta con il codice 3 di [SoundSystem](./soundsystem.md), che libera tutto).

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # ferma e rilascia questo player

### Vedi anche

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
