---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Fonction)

### Format

**soundloadraw** ( [tableau\[](./arrays.md)\] )

retourne une [expression_chaîne](./stringexpressions.md)

### Description

Construit une ressource sonore directement à partir d’échantillons audio bruts et retourne son identifiant de ressource (une chaîne), qui peut ensuite être passé à [Sound](./sound.md), [SoundPlay](./soundplay.md) ou [SoundPlayer](./soundplayer.md).

L’argument est un tableau à une dimension d’amplitudes d’échantillons. Chaque valeur doit être comprise entre **-1.0 et 1.0** (les valeurs hors de cet intervalle sont ramenées à ses bornes). Les échantillons sont joués à la fréquence indiquée par [SoundSampleRate](./soundsamplerate.md) — *N* échantillons produisent donc *N* / soundsamplerate secondes de son.

C’est la façon la plus bas niveau de créer un son : vous fournissez la forme d’onde exacte, échantillon par échantillon. Pour façonner plutôt des *sons* générés, voir [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) et [SoundHarmonics](./soundharmonics.md).

### Exemple

    rem un son sinusoïdal de 440 Hz d’une demi-seconde
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Voir Aussi

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
