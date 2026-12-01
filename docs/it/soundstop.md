---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Istruzione)

### Formato

**soundstop** *player#*

### Descrizione

Ferma la riproduzione di un'istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md). A differenza di [SoundPause](./soundpause.md), la posizione di riproduzione non viene mantenuta — suonare di nuovo l'istanza riparte dall'inizio.

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # riparte dall'inizio

### Vedi anche

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
