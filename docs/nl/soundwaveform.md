---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Opdracht)

### Formaat

**soundwaveform** *getal*\
**soundwaveform** [tabel\[](./arrays.md)\]\
**soundwaveform** [tabel\[](./arrays.md)\], *logic*

### Beschrijving

Kiest de vorm van de golf waarmee [Sound](./sound.md), [SoundPlay](./soundplay.md) en [SoundLoad](./soundload.md) tonen maken. Het geldt voor tonen die *daarna* gemaakt worden; op mediabestanden en ruwe geluiden heeft het geen invloed.

**Ingebouwde golfvormen** — geef een *getal* mee:

| Getal | Golfvorm             |
|-------|----------------------|
| 0     | Sinus (de standaard) |
| 1     | Blok                 |
| 2     | Driehoek             |
| 3     | Zaagtand             |
| 4     | Puls                 |

**Eigen golfvorm** — geef een eendimensionale tabel mee die één volledige golf beschrijft. Er zijn twee manieren, die je kiest met de vlag *logic* (die mag je weglaten; standaard false / uit):

- *logic* uit — de tabel is een lijst met ruwe amplitudes (elk van -1.0 tot 1.0), gelijkmatig verdeeld over één golf. Geef je precies [SoundSampleRate](./soundsamplerate.md) waarden mee, dan leg je de golf sample per sample vast.
- *logic* aan — de tabel is een lijst met breekpunten *amplitude, lengte* (`a1, len1, a2, len2, ...`); de golf wordt getekend met rechte lijnen tussen de amplitudes, waarbij elk stuk zijn eigen lengte krijgt.

### Voorbeeld

    soundwaveform 1        # blokgolf
    sound 440, 500

    rem eigen driehoek met breekpunten (vorm met logic)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # terug naar de standaard sinus

### Zie ook

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
