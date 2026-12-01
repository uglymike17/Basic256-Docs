---
title: "Sound"
sidebar_label: "Sound"
---

## Sound (Istruzione)

### Formato

**sound** *frequenza*, *durata*\
**sound** ( *frequenza*, *durata* )\
**sound** [array\[](./arrays.md)\]\
**sound** ( [array\[](./arrays.md)\] )\
**sound** [{ frequenza1, durata1, frequenza2, durata2, ... }](./lists.md)\
**sound** *nome_file*\
**sound** *url*\
**sound** *risorsa*\
**sound** *player#*

#### Suoni polifonici

**sound** [array\[,](./arrays.md)\]\
**sound** ( [array\[,](./arrays.md)\] )\
**sound** [{ { frequenza1, durata1 }, { frequenza2, durata2 }, ... }](./lists.md)

### Descrizione

Suona un suono dagli altoparlanti del computer. La frequenza è espressa in Hz e la durata in millisecondi (1000 in un secondo). Si può passare anche un array o una lista di frequenze e durate. Questo elimina i “clic” tra un suono e l'altro quando se ne suonano diversi in sequenza.

Gli array unidimensionali e le liste devono avere un numero pari di valori. Un array bidimensionale può avere un numero qualsiasi di righe ma deve avere due colonne.

Si possono passare anche un *nome_file* o un *url* di un file multimediale, una stringa *risorsa* da [SoundLoad](./soundload.md), o un *player#* da [SoundPlayer](./soundplayer.md). **Sound** è il gemello bloccante di [SoundPlay](./soundplay.md) — stessi argomenti, ma aspetta che la riproduzione finisca prima di eseguire la riga successiva.

### Vedi anche

[Say](./say.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md), [Volume](./volume.md)

### Cronologia

|  |  |
|----|----|
| 0.9.5g | Aggiunto il supporto audio per i sistemi LINUX |
| 0.9.5h | L’audio su Windows usa ora il dispositivo audio predefinito |
| 1.99.99.55 | Aggiunto il supporto per le liste bidimensionali |
| 1.99.99.72 | Aggiunti i suoni polifonici; le \[\] sulle variabili array sono ora obbligatorie |
