---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Instruction)

### Format

**soundwaveform** *numéro*\
**soundwaveform** [tableau\[](./arrays.md)\]\
**soundwaveform** [tableau\[](./arrays.md)\], *logique*

### Description

Choisit la forme de l’onde utilisée pour générer les sons de [Sound](./sound.md), [SoundPlay](./soundplay.md) et [SoundLoad](./soundload.md). Elle s’applique aux sons générés *après* son appel ; elle n’a aucun effet sur les fichiers médias ni sur les sons bruts.

**Formes d’onde intégrées** — passez un *numéro* :

| Numéro | Forme d’onde |
|--------|----------|
| 0 | Sinusoïdale (par défaut) |
| 1 | Carrée |
| 2 | Triangulaire |
| 3 | Dent de scie |
| 4 | Impulsion |

**Forme d’onde personnalisée** — passez un tableau à une dimension qui décrit un cycle complet de l’onde. Il existe deux interprétations, choisies par l’option facultative *logique* (faux / désactivée par défaut) :

- *logique* désactivée — le tableau est une liste de valeurs d’amplitude brutes (chacune de -1.0 à 1.0) réparties uniformément sur un cycle. Passer exactement [SoundSampleRate](./soundsamplerate.md) valeurs définit le cycle échantillon par échantillon.
- *logique* activée — le tableau est une liste de points *amplitude, longueur* (`a1, long1, a2, long2, ...`) ; l’onde est tracée par des lignes droites entre les amplitudes, chaque segment ayant la longueur relative indiquée.

### Exemple

    soundwaveform 1        # onde carrée
    sound 440, 500

    rem triangle personnalisé à partir de points (forme logique)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # retour à la sinusoïde par défaut

### Voir Aussi

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
