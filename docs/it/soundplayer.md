---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Funzione)

### Formato

**soundplayer** ( *nome_file* )\
**soundplayer** ( *url* )\
**soundplayer** ( *risorsa* )\
**soundplayer** ( [array\[](./arrays.md)\] )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Costruisce un'istanza di suono **senza avviarla** e ne restituisce il *player#*. È l'id che ti serve ogni volta che vuoi controllare in seguito un suono preciso — [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) e compagnia accettano tutte questo id intero.

A differenza di [SoundPlay](./soundplay.md) con un argomento stringa (che crea una nuova istanza a ogni chiamata), un player è un'unica istanza riutilizzabile: avviarlo, metterlo in pausa e fermarlo agiscono sempre sullo stesso suono.

### Esempio

    music = soundplayer("song.mp3")
    soundplay music         # avvia
    pause 2.0
    soundpause music        # mette in pausa
    pause 1.0
    soundplay music         # riprende da dove era in pausa
    soundwait music         # aspetta la fine

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
