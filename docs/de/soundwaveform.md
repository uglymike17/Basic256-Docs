---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Anweisung)

### Format

**soundwaveform** *Zahl*\
**soundwaveform** [Array\[](./arrays.md)\]\
**soundwaveform** [Array\[](./arrays.md)\], *Logik*

### Beschreibung

Wählt die Form der Welle, mit der [Sound](./sound.md), [SoundPlay](./soundplay.md) und [SoundLoad](./soundload.md) Töne erzeugen. Wirkt auf Töne, die *nach* dem Aufruf erzeugt werden; auf Mediendateien und rohe Klänge hat es keine Wirkung.

**Eingebaute Wellenformen** – übergib eine *Zahl*:

| Zahl | Wellenform |
|--------|----------|
| 0 | Sinus (die Voreinstellung) |
| 1 | Rechteck |
| 2 | Dreieck |
| 3 | Sägezahn |
| 4 | Puls |

**Eigene Wellenform** – übergib ein eindimensionales Array, das eine volle Schwingung der Welle beschreibt. Es gibt zwei Deutungen, gewählt mit dem optionalen Schalter *Logik* (Voreinstellung falsch/aus):

- *Logik* aus – das Array ist eine Liste roher Amplitudenwerte (jeweils -1.0 bis 1.0), gleichmäßig über eine Schwingung verteilt. Mit genau [SoundSampleRate](./soundsamplerate.md) Werten ist die Schwingung Abtastwert für Abtastwert festgelegt.
- *Logik* ein – das Array ist eine Liste von Stützpunkten *Amplitude, Länge* (`a1, len1, a2, len2, ...`); die Welle entsteht durch gerade Linien zwischen den Amplituden, und jeder Abschnitt bekommt seine relative Länge.

### Beispiel

    soundwaveform 1        # Rechteckwelle
    sound 440, 500

    rem eigenes Dreieck aus Stützpunkten (Logik-Form)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # zurück zum voreingestellten Sinus

### Siehe auch

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
