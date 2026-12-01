---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Istruzione)

### Formato

**soundloop** *player#*, *conteggio*\
**soundloop** *risorsa*, *conteggio*\
**soundloop** *conteggio*

### Descrizione

Imposta quante volte si ripete un suono.

- **soundloop** *player#*, *conteggio* — imposta il numero di ripetizioni di un'istanza di suono, dove *player#* è l'id intero restituito da [SoundPlayer](./soundplayer.md).
- **soundloop** *risorsa*, *conteggio* — imposta il numero di ripetizioni predefinito di una risorsa caricata con [SoundLoad](./soundload.md); ogni futura riproduzione di quella risorsa usa questo numero.
- **soundloop** *conteggio* — si applica all'ultimo suono suonato.

Un *conteggio* di 1 suona il suono una volta (il valore predefinito). Un conteggio di 2 lo suona due volte, e così via. Un conteggio di **0 ripete il suono all'infinito**, finché non viene fermato con [SoundStop](./soundstop.md).

Imposta il numero di ripetizioni prima di iniziare la riproduzione (o su una risorsa prima che venga suonata).

### Esempio

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # ripeti per sempre
    soundplay beat
    pause 10.0
    soundstop beat

### Vedi anche

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
