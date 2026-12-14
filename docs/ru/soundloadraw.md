---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Функция)

### Формат

**soundloadraw** ( [массив\[](./arrays.md)\] )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Создаёт звуковой ресурс прямо из необработанных звуковых отсчётов и возвращает его дескриптор (строку), который затем можно передать в [Sound](./sound.md), [SoundPlay](./soundplay.md) или [SoundPlayer](./soundplayer.md).

Аргумент — одномерный массив амплитуд отсчётов. Каждое значение должно быть от **-1.0 до 1.0** (значения вне этого диапазона ограничиваются). Отсчёты воспроизводятся с частотой, которую сообщает [SoundSampleRate](./soundsamplerate.md), — так что *N* отсчётов дают *N* / soundsamplerate секунд звука.

Это самый низкоуровневый способ создать звук: вы задаёте точную форму волны, отсчёт за отсчётом. Чтобы вместо этого изменять генерируемые *тоны*, см. [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) и [SoundHarmonics](./soundharmonics.md).

### Пример

    rem синусоидальный тон 440 Гц длительностью полсекунды
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### См. также

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
