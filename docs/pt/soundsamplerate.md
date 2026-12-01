---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Função)

### Formato

**soundsamplerate**

devolve [expressão_inteira](./integerexpressions.md)

### Descrição

Devolve a taxa de amostragem, em amostras por segundo (Hz), usada pelo sistema de som para gerar e tocar áudio. É a esta taxa que são tocados os valores de amostras em bruto passados a [SoundLoadRaw](./soundloadraw.md) e as formas de onda personalizadas de [SoundWaveform](./soundwaveform.md) — um elemento do array por amostra, a esta taxa.

### Exemplo

    rem construir um segundo de uma onda sinusoidal de 440 Hz como amostras em bruto
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Ver também

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
