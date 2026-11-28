---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (Opdracht)

### Formaat

**soundloop** *speler#*, *aantal*\
**soundloop** *bron*, *aantal*\
**soundloop** *aantal*

### Beschrijving

Stelt in hoe vaak een geluid herhaald wordt.

- **soundloop** *speler#*, *aantal* — stelt het aantal herhalingen in voor een bepaald geluid, waarbij *speler#* het gehele id is dat [SoundPlayer](./soundplayer.md) teruggaf.
- **soundloop** *bron*, *aantal* — stelt het standaardaantal herhalingen in voor een bron die met [SoundLoad](./soundload.md) geladen werd; elke keer dat die bron daarna speelt, wordt dit aantal gebruikt.
- **soundloop** *aantal* — geldt voor het geluid dat het laatst gestart werd.

Met een *aantal* van 1 speelt het geluid één keer (dat is de standaard). Met 2 speelt het twee keer, enzovoort. Met **0 wordt het geluid eindeloos herhaald**, tot je het stopt met [SoundStop](./soundstop.md).

Stel het aantal herhalingen in voordat het afspelen begint (of bij een bron voordat ze gespeeld wordt).

### Voorbeeld

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # herhaal voor altijd
    soundplay beat
    pause 10.0
    soundstop beat

### Zie ook

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
