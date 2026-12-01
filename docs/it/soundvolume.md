---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Istruzione)

### Formato

**soundvolume** *player#*, *volume*\
**soundvolume** *risorsa*, *volume*

### Descrizione

Imposta il volume di un singolo suono, senza toccare gli altri suoni né il volume generale ([Volume](./volume.md)). *volume* va da 0 (silenzio) a 10 (volume massimo); i valori fuori da questo intervallo vengono limitati.

- **soundvolume** *player#*, *volume* — imposta il volume di una specifica istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).
- **soundvolume** *risorsa*, *volume* — imposta il volume predefinito di una risorsa caricata con [SoundLoad](./soundload.md); ogni futura riproduzione di quella risorsa parte a questo volume. Se non è caricata nessuna risorsa con quell'identificatore, viene provocato ERROR_SOUNDRESOURCE.

### Esempio

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # le prossime riproduzioni di questa risorsa sono sommesse
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # solo questa istanza

### Vedi anche

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
