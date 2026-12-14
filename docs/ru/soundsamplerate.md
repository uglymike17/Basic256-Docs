---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (Функция)

### Формат

**soundsamplerate**

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает частоту дискретизации в отсчётах в секунду (Гц), с которой звуковая система создаёт и воспроизводит звук. С этой частотой воспроизводятся необработанные отсчёты, переданные в [SoundLoadRaw](./soundloadraw.md), и собственные формы волны в [SoundWaveform](./soundwaveform.md) — по одному элементу массива на отсчёт.

### Пример

    rem построить одну секунду синусоиды 440 Гц из необработанных отсчётов
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### См. также

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
