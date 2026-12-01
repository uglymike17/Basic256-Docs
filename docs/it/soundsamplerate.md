---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Funzione)

### Formato

**soundsamplerate**

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce la frequenza di campionamento, in campioni al secondo (Hz), usata dal sistema audio per generare e riprodurre l'audio. È la frequenza a cui vengono riprodotti i valori dei campioni grezzi passati a [SoundLoadRaw](./soundloadraw.md) e le forme d'onda personalizzate di [SoundWaveform](./soundwaveform.md) — un elemento dell'array per campione, a questa frequenza.

### Esempio

    rem costruisce un secondo di onda sinusoidale a 440 Hz come campioni grezzi
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Vedi anche

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
