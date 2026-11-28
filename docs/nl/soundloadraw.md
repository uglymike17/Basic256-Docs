---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Functie)

### Formaat

**soundloadraw** ( [tabel\[](./arrays.md)\] )

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

Maakt een geluidsbron rechtstreeks uit ruwe geluidssamples en geeft de naam van die bron (een string) terug. Die kan je daarna doorgeven aan [Sound](./sound.md), [SoundPlay](./soundplay.md) of [SoundPlayer](./soundplayer.md).

Het argument is een eendimensionale tabel met de amplitudes van de samples. Elke waarde moet tussen **-1.0 en 1.0** liggen (waarden daarbuiten worden op de grens gezet). De samples worden afgespeeld met de snelheid die [SoundSampleRate](./soundsamplerate.md) teruggeeft — *N* samples geven dus *N* / soundsamplerate seconden geluid.

Dit is de meest eenvoudige, rechtstreekse manier om een geluid te maken: je geeft zelf de precieze golfvorm op, sample per sample. Wil je liever gemaakte *tonen* vormgeven, kijk dan bij [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) en [SoundHarmonics](./soundharmonics.md).

### Voorbeeld

    rem a half-second 440 Hz sine tone
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Zie ook

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
