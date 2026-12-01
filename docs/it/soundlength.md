---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Funzione)

### Formato

**soundlength**\
**soundlength** ( *player#* )

restituisce [espressione_decimale](./floatexpressions.md)

### Descrizione

Restituisce la lunghezza (durata) in secondi di un suono.

- **soundlength** senza argomento restituisce la lunghezza dell'ultimo suono suonato.
- **soundlength(** *player#* **)** restituisce la lunghezza di una specifica istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).

Per alcuni file multimediali la durata può non essere disponibile nell'istante in cui inizia la riproduzione; in quel caso l'interprete aspetta un po' (fino a due secondi) che il file la comunichi.

### Esempio

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### Vedi anche

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
