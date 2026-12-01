---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Funzione)

### Formato

**soundposition** ( *player#* )

restituisce [espressione_decimale](./floatexpressions.md)

### Descrizione

Restituisce la posizione di riproduzione corrente, in secondi, di un'istanza di suono. *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
