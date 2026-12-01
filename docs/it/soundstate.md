---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Funzione)

### Formato

**soundstate** ( *player#* )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce lo stato di riproduzione di un'istanza di suono. *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).

| Valore | Significato |
|-------|-------------------------------|
| 0 | fermo (o ha finito di suonare) |
| 1 | in riproduzione |
| 2 | in pausa |

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### Vedi anche

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
