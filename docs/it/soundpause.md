---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Istruzione)

### Formato

**soundpause** *player#*

### Descrizione

Mette in pausa la riproduzione di un'istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md). La posizione di riproduzione viene mantenuta; riprendi dallo stesso punto con **soundplay** *player#*.

Non esiste un'istruzione “riprendi” a parte — [SoundPlay](./soundplay.md) con un *player#* avvia un player fermo o riprende uno in pausa.

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # blocca la riproduzione
    pause 1.0
    soundplay music      # riprende da dove si era fermata

### Vedi anche

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
