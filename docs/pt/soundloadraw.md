---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Função)

### Formato

**soundloadraw** ( [array\[](./arrays.md)\] )

devolve [expressão_string](./stringexpressions.md)

### Descrição

Constrói um recurso de som diretamente a partir de amostras de áudio em bruto e devolve o identificador do recurso (uma string), que pode depois ser passado a [Sound](./sound.md), [SoundPlay](./soundplay.md) ou [SoundPlayer](./soundplayer.md).

O argumento é um array unidimensional de amplitudes das amostras. Cada valor deve estar entre **-1.0 e 1.0** (os valores fora desse intervalo são limitados a ele). As amostras são tocadas à taxa indicada por [SoundSampleRate](./soundsamplerate.md) — por isso, *N* amostras dão *N* / soundsamplerate segundos de áudio.

É a forma de mais baixo nível de criar um som: fornece a forma de onda exata, amostra a amostra. Para moldar *tons* gerados, veja antes [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) e [SoundHarmonics](./soundharmonics.md).

### Exemplo

    rem meio segundo de um tom sinusoidal de 440 Hz
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Ver também

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
