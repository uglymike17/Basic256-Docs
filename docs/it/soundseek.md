---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Istruzione)

### Formato

**soundseek** *player#*, *posizione*

### Descrizione

Sposta la posizione di riproduzione di un'istanza di suono a *posizione* secondi dall'inizio. *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md); *posizione* è una [espressione_numerica](./numericexpressions.md) in secondi (sono ammessi i decimali).

Per alcuni file multimediali lo spostamento può non essere possibile nell'istante in cui inizia la riproduzione; in quel caso l'interprete aspetta un po' (fino a due secondi) che diventi possibile.

### Esempio

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # salta avanti di 30 secondi
    print soundposition(music)

### Vedi anche

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
