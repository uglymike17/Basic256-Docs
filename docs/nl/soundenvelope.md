---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Opdracht)

### Formaat

**soundenvelope** *attack*, *decay*, *sustain*, *release*\
**soundenvelope** [tabel\[](./arrays.md)\]\
**soundenvelope**

### Beschrijving

Geeft het volume van gemaakte tonen een vorm over hun duur, in plaats van ze op een vlak niveau te spelen. Het geldt voor tonen die *daarna* gemaakt worden.

**Vorm met vier waarden (ADSR)** — de klassieke volumevorm (envelope):

- *attack* — de tijd, in milliseconden, om van stilte naar het volle volume te stijgen.
- *decay* — de tijd, in milliseconden, om van het volle volume naar het sustain-niveau te dalen.
- *sustain* — het volume dat aangehouden wordt, van 0.0 tot 1.0.
- *release* — de tijd, in milliseconden, om aan het einde van het sustain-niveau weg te sterven tot stilte.

**Vorm met een tabel** — een eigen volumevorm, gegeven als breekpunten die afwisselend een *niveau* en een *duur* zijn, en die eindigen met een niveau en dan een release-tijd: `level0, dur0, level1, dur1, ..., levelN, release`. Niveaus gaan van 0.0 tot 1.0 en de duur is in milliseconden. De tabel heeft dus altijd een even aantal waarden, minstens vier. Het volume gaat in rechte lijnen van het ene niveau naar het volgende.

**Zonder argumenten** — haalt de volumevorm weg, zodat tonen weer met een vast volume spelen.

### Voorbeeld

    soundenvelope 50, 100, 0.6, 200    # attack 50ms, decay 100ms,
                                       # sustain 0.6, release 200ms
    sound 440, 1000
    soundenvelope                      # terug naar vlakke tonen

### Zie ook

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
