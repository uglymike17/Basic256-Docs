---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Anweisung)

### Format

**soundharmonics** *Oberton*, *Amplitude*\
**soundharmonics** [Array\[](./arrays.md)\]\
**soundharmonics**

### Beschreibung

Fügt erzeugten Tönen Obertöne hinzu, indem ganzzahlige Vielfache der Grundfrequenz beigemischt werden; das ergibt einen volleren Klang. Wirkt auf Töne, die *nach* dem Aufruf erzeugt werden.

- *Oberton* ist eine ganze Zahl ab 1: 1 ist der Grundton (die Note selbst), 2 eine Oktave höher, 3 eine Oktave und eine Quinte höher und so weiter.
- *Amplitude* ist die relative Stärke dieses Obertons, 0.0 bis 1.0.

Der Grundton (Oberton 1) ist immer vorhanden – er kann auf jede Amplitude gesetzt werden, auch auf 0.0. Wird ein *anderer* Oberton auf die Amplitude 0.0 gesetzt, wird er entfernt.

**Array-Form** – mehrere auf einmal setzen, als Paare *Oberton, Amplitude*: `h1, a1, h2, a2, ...` (eine einzelne Zeile oder ein Array mit zwei Spalten).

**Ohne Argumente** – entfernt alle hinzugefügten Obertöne; übrig bleibt der reine Grundton.

### Beispiel

    soundharmonics 2, 0.5       # die Oktave mit halber Stärke hinzufügen
    soundharmonics 3, 0.25      # die Quinte darüber hinzufügen
    sound 220, 1000
    soundharmonics              # zurück zum reinen Ton

    rem dasselbe, auf einmal gesetzt
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Siehe auch

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
