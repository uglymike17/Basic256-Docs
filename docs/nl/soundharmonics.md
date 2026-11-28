---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Opdracht)

### Formaat

**soundharmonics** *harmonische*, *amplitude*\
**soundharmonics** [tabel\[](./arrays.md)\]\
**soundharmonics**

### Beschrijving

Voegt boventonen toe aan gemaakte tonen, door veelvouden van de grondfrequentie erbij te mengen; zo klinkt de toon voller. Het geldt voor tonen die *daarna* gemaakt worden.

- *harmonische* is een geheel getal van 1 of meer: 1 is de grondtoon (de noot zelf), 2 is een octaaf hoger, 3 is een octaaf en een kwint hoger, enzovoort.
- *amplitude* is de sterkte van die harmonische ten opzichte van de rest, van 0.0 tot 1.0.

De grondtoon (harmonische 1) is er altijd — je mag hem op elke amplitude zetten, ook op 0.0. Zet je een *andere* harmonische op amplitude 0.0, dan wordt die weggehaald.

**Vorm met een tabel** — stel er meerdere tegelijk in, als paren *harmonische, amplitude*: `h1, a1, h2, a2, ...` (één rij, of een tabel met twee kolommen).

**Zonder argumenten** — wist alle toegevoegde harmonischen, zodat alleen de grondtoon overblijft.

### Voorbeeld

    soundharmonics 2, 0.5       # voeg het octaaf toe op halve sterkte
    soundharmonics 3, 0.25      # voeg de kwint daarboven toe
    sound 220, 1000
    soundharmonics              # terug naar een zuivere toon

    rem hetzelfde, in één keer ingesteld
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Zie ook

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
