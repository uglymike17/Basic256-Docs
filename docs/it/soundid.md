---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Funzione)

### Formato

**soundid**

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce l'id dell'ultimo suono suonato. È lo stesso id che restituisce [SoundPlayer](./soundplayer.md), ma ti permette di ottenere l'id di un suono avviato con la più semplice istruzione [SoundPlay](./soundplay.md), per poterlo poi controllare con [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) e le altre funzioni che accettano un *player#*.

### Esempio

    soundplay "song.mp3"
    music = soundid          # cattura l'id di ciò che è appena partito
    pause 2.0
    print soundposition(music)
    soundstop music

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
