---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Functie)

### Formaat

**soundsamplerate**

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft de samplefrequentie terug, in samples per seconde (Hz), waarmee het geluidssysteem geluid maakt en afspeelt. Met deze snelheid worden de ruwe samplewaarden van [SoundLoadRaw](./soundloadraw.md) en de eigen golfvormen van [SoundWaveform](./soundwaveform.md) afgespeeld — één element van de tabel per sample.

### Voorbeeld

    rem maak één seconde van een sinusgolf van 440 Hz als ruwe samples
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Zie ook

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
