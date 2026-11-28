---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Instruction)

### Format

**soundharmonics** *harmonique*, *amplitude*\
**soundharmonics** [tableau\[](./arrays.md)\]\
**soundharmonics**

### Description

Ajoute des harmoniques aux sons générés en mélangeant des multiples entiers de la fréquence fondamentale, ce qui donne un timbre plus riche. Elle s’applique aux sons générés *après* son appel.

- *harmonique* est un entier supérieur ou égal à 1 : 1 est la fondamentale (la note elle-même), 2 est l’octave supérieure, 3 une octave plus une quinte, et ainsi de suite.
- *amplitude* est l’intensité relative de cette harmonique, de 0.0 à 1.0.

La fondamentale (harmonique 1) existe toujours — on peut lui donner n’importe quelle amplitude, y compris 0.0. Donner l’amplitude 0.0 à toute *autre* harmonique la supprime.

**Forme tableau** — définit plusieurs harmoniques en une fois sous forme de paires *harmonique, amplitude* : `h1, a1, h2, a2, ...` (sur une seule ligne, ou dans un tableau à deux colonnes).

**Sans argument** — efface toutes les harmoniques ajoutées et rétablit la fondamentale seule.

### Exemple

    soundharmonics 2, 0.5       # ajoute l’octave à mi-intensité
    soundharmonics 3, 0.25      # ajoute la quinte au-dessus
    sound 220, 1000
    soundharmonics              # retour à un son pur

    rem la même chose, en une seule fois
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Voir Aussi

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
