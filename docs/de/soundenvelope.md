---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Anweisung)

### Format

**soundenvelope** *Anstieg*, *Abfall*, *Haltepegel*, *Ausklang*\
**soundenvelope** [Array\[](./arrays.md)\]\
**soundenvelope**

### Beschreibung

Formt die Lautstärke erzeugter Töne über ihre Dauer, statt sie gleichbleibend laut zu spielen. Wirkt auf Töne, die *nach* dem Aufruf erzeugt werden.

**Form mit vier Werten (ADSR)** – die klassische Hüllkurve:

- *Anstieg* (Attack) – Zeit in Millisekunden, um von Stille auf volle Amplitude zu steigen.
- *Abfall* (Decay) – Zeit in Millisekunden, um von voller Amplitude auf den Haltepegel zu fallen.
- *Haltepegel* (Sustain) – die gehaltene Amplitude, 0.0 bis 1.0.
- *Ausklang* (Release) – Zeit in Millisekunden, um am Ende vom Haltepegel bis zur Stille auszublenden.

**Array-Form** – eine eigene Hüllkurve aus abwechselnden Stützpunkten *Pegel, Dauer*, die mit einem Pegel und dann einer Ausklangzeit endet: `Pegel0, Dauer0, Pegel1, Dauer1, ..., PegelN, Ausklang`. Pegel liegen zwischen 0.0 und 1.0, Dauern sind in Millisekunden. Das Array hat deshalb immer eine gerade Anzahl von Werten, mindestens vier. Zwischen aufeinanderfolgenden Pegeln ändert sich die Amplitude geradlinig.

**Ohne Argumente** – entfernt die Hüllkurve; Töne werden wieder mit gleichbleibender Amplitude gespielt.

### Beispiel

    soundenvelope 50, 100, 0.6, 200    # Anstieg 50 ms, Abfall 100 ms,
                                       # Haltepegel 0.6, Ausklang 200 ms
    sound 440, 1000
    soundenvelope                      # zurück zu gleichmäßigen Tönen

### Siehe auch

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
