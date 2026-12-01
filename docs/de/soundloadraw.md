---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (Funktion)

### Format

**soundloadraw** ( [Array\[](./arrays.md)\] )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Baut eine Klangressource direkt aus rohen Audio-Abtastwerten und gibt ihre Ressourcenkennung (eine Zeichenkette) zurück, die dann an [Sound](./sound.md), [SoundPlay](./soundplay.md) oder [SoundPlayer](./soundplayer.md) übergeben werden kann.

Das Argument ist ein eindimensionales Array von Amplituden. Jeder Wert sollte zwischen **-1.0 und 1.0** liegen (Werte außerhalb werden begrenzt). Die Abtastwerte werden mit der Rate abgespielt, die [SoundSampleRate](./soundsamplerate.md) meldet – *N* Abtastwerte ergeben also *N* / soundsamplerate Sekunden Ton.

Das ist die unterste Ebene, einen Klang zu machen: Du lieferst die genaue Wellenform, Abtastwert für Abtastwert. Um stattdessen erzeugte *Töne* zu formen, siehe [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) und [SoundHarmonics](./soundharmonics.md).

### Beispiel

    rem ein Sinuston von 440 Hz, eine halbe Sekunde lang
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### Siehe auch

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
