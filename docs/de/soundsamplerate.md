---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Funktion)

### Format

**soundsamplerate**

gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Gibt die Abtastrate in Abtastwerten pro Sekunde (Hz) zurück, mit der das Tonsystem Audio erzeugt und abspielt. Mit dieser Rate werden die rohen Abtastwerte abgespielt, die an [SoundLoadRaw](./soundloadraw.md) übergeben werden, ebenso eigene Wellenformen in [SoundWaveform](./soundwaveform.md) – ein Array-Element pro Abtastwert bei dieser Rate.

### Beispiel

    rem eine Sekunde einer Sinuswelle mit 440 Hz als rohe Abtastwerte bauen
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Siehe auch

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
