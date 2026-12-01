---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Istruzione)

### Formato

**soundfade** *player#*, *volume*, *secondi*\
**soundfade** *player#*, *volume*, *secondi*, *ritardo*\
**soundfade** *risorsa*, *volume*, *secondi*, *ritardo*

### Descrizione

Cambia gradualmente il volume di un suono fino a un nuovo *volume* in *secondi*, aspettando facoltativamente *ritardo* secondi prima che inizi la dissolvenza. Sia *secondi* sia *ritardo* sono in secondi e possono avere decimali.

- *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).
- *risorsa* è un identificatore di [SoundLoad](./soundload.md); la dissolvenza viene programmata e applicata la prossima volta che quella risorsa viene suonata.
- *volume* è il livello da raggiungere, da 0 (silenzio) a 10 (massimo); i valori fuori da questo intervallo vengono limitati.

Se sia *secondi* sia *ritardo* sono più brevi di circa 25 ms, la modifica viene applicata subito, esattamente come [SoundVolume](./soundvolume.md). Con la forma a tre argomenti la dissolvenza inizia senza ritardo.

### Esempio

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # sale al massimo in 3 secondi
    # ... più tardi ...
    soundfade music, 0, 2.0, 5.0    # dopo 5s, sfuma fino al silenzio in 2s

### Vedi anche

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
