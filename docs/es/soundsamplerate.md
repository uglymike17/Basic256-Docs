---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Función)

### Formato

**soundsamplerate**

devuelve [expresión_entera](./integerexpressions.md)

### Descripción

Devuelve la frecuencia de muestreo, en muestras por segundo (Hz), que usa el sistema de sonido para generar y reproducir audio. Es la frecuencia a la que se reproducen los valores de muestra en bruto pasados a [SoundLoadRaw](./soundloadraw.md) y las formas de onda propias de [SoundWaveform](./soundwaveform.md): un elemento del array por muestra a esta frecuencia.

### Ejemplo

    rem construir un segundo de onda senoidal de 440 Hz con muestras en bruto
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Véase también

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
