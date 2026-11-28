---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Instruction)

### Format

**soundenvelope** *attaque*, *déclin*, *maintien*, *relâchement*\
**soundenvelope** [tableau\[](./arrays.md)\]\
**soundenvelope**

### Description

Façonne le volume des sons générés tout au long de leur durée, au lieu de les jouer à un niveau constant. Elle s’applique aux sons générés *après* son appel.

**Forme à quatre valeurs (ADSR)** — l’enveloppe d’amplitude classique :

- *attaque* — temps, en millisecondes, pour passer du silence à l’amplitude maximale.
- *déclin* — temps, en millisecondes, pour redescendre de l’amplitude maximale au niveau de maintien.
- *maintien* — l’amplitude tenue, de 0.0 à 1.0.
- *relâchement* — temps, en millisecondes, pour passer du niveau de maintien au silence à la fin du son.

**Forme tableau** — une enveloppe personnalisée donnée sous forme de points *niveau, durée* alternés, terminée par un niveau puis un temps de relâchement : `niveau0, durée0, niveau1, durée1, ..., niveauN, relâchement`. Les niveaux vont de 0.0 à 1.0 et les durées sont en millisecondes. Le tableau doit contenir un nombre impair de valeurs (plus de quatre). L’amplitude varie en ligne droite entre deux niveaux successifs.

**Sans argument** — supprime l’enveloppe : les sons sont de nouveau joués à amplitude constante.

### Exemple

    soundenvelope 50, 100, 0.6, 200    # attaque 50 ms, déclin 100 ms,
                                       # maintien 0.6, relâchement 200 ms
    sound 440, 1000
    soundenvelope                      # retour aux sons constants

### Voir Aussi

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
