---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Funzione)

### Formato

**soundloadraw** ( [array\[](./arrays.md)\] )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Costruisce una risorsa sonora direttamente da campioni audio grezzi e ne restituisce l'identificatore (una stringa), che si può poi passare a [Sound](./sound.md), [SoundPlay](./soundplay.md) o [SoundPlayer](./soundplayer.md).

L'argomento è un array unidimensionale di ampiezze dei campioni. Ogni valore dovrebbe stare tra **-1.0 e 1.0** (i valori fuori da questo intervallo vengono limitati). I campioni vengono riprodotti alla frequenza indicata da [SoundSampleRate](./soundsamplerate.md) — quindi *N* campioni producono *N* / soundsamplerate secondi di audio.

È il modo di più basso livello per creare un suono: fornisci la forma d'onda esatta, campione per campione. Per modellare invece i *toni* generati, vedi [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) e [SoundHarmonics](./soundharmonics.md).

### Esempio

    rem mezzo secondo di tono sinusoidale a 440 Hz
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Vedi anche

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
