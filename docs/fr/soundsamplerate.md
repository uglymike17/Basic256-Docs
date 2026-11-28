---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Fonction)

### Format

**soundsamplerate**

retourne une [expression_entière](./integerexpressions.md)

### Description

Retourne la fréquence d’échantillonnage, en échantillons par seconde (Hz), utilisée par le système sonore pour générer et jouer le son. C’est la fréquence à laquelle sont joués les échantillons bruts passés à [SoundLoadRaw](./soundloadraw.md) et les formes d’onde personnalisées de [SoundWaveform](./soundwaveform.md) — un élément du tableau par échantillon, à cette fréquence.

### Exemple

    rem construit une seconde d’onde sinusoïdale à 440 Hz en échantillons bruts
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Voir Aussi

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
