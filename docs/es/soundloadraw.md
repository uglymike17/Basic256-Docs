---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Función)

### Formato

**soundloadraw** ( [array\[](./arrays.md)\] )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Construye un recurso de sonido directamente a partir de muestras de audio en bruto y devuelve su identificador de recurso (una cadena), que luego puede pasarse a [Sound](./sound.md), [SoundPlay](./soundplay.md) o [SoundPlayer](./soundplayer.md).

El argumento es un array de una dimensión con las amplitudes de las muestras. Cada valor debe estar entre **-1.0 y 1.0** (los valores fuera de ese intervalo se ajustan a él). Las muestras se reproducen a la frecuencia que indica [SoundSampleRate](./soundsamplerate.md), así que *N* muestras dan *N* / soundsamplerate segundos de audio.

Es la forma de más bajo nivel de crear un sonido: das la forma de onda exacta, muestra a muestra. Para dar forma a *tonos* generados, consulta [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) y [SoundHarmonics](./soundharmonics.md).

### Ejemplo

    rem un tono senoidal de 440 Hz durante medio segundo
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Véase también

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
