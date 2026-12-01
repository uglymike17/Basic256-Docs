---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Istruzione)

### Formato

**soundwaveform** *numero*\
**soundwaveform** [array\[](./arrays.md)\]\
**soundwaveform** [array\[](./arrays.md)\], *logica*

### Descrizione

Sceglie la forma dell'onda usata per generare i toni di [Sound](./sound.md), [SoundPlay](./soundplay.md) e [SoundLoad](./soundload.md). Riguarda i toni generati *dopo* la chiamata; non ha effetto sui file multimediali né sui suoni grezzi.

**Forme d'onda predefinite** — passa un *numero*:

| Numero | Forma d'onda |
|--------|----------|
| 0 | Sinusoidale (la predefinita) |
| 1 | Quadra |
| 2 | Triangolare |
| 3 | A dente di sega |
| 4 | Impulso |

**Forma d'onda personalizzata** — passa un array unidimensionale che descrive un ciclo completo dell'onda. Ci sono due interpretazioni, scelte dall'indicatore facoltativo *logica* (predefinito falso / spento):

- *logica* spenta — l'array è un elenco di valori di ampiezza grezzi (ciascuno da -1.0 a 1.0) campionati uniformemente lungo un ciclo. Passare esattamente [SoundSampleRate](./soundsamplerate.md) valori definisce il ciclo campione per campione.
- *logica* accesa — l'array è un elenco di punti *ampiezza, lunghezza* (`a1, lun1, a2, lun2, ...`); l'onda viene disegnata interpolando linee rette tra le ampiezze, dando a ogni segmento la sua lunghezza relativa.

### Esempio

    soundwaveform 1        # onda quadra
    sound 440, 500

    rem triangolo personalizzato da punti (forma logica)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # di nuovo la sinusoide predefinita

### Vedi anche

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Disponibilità

BASIC-256 2.0 e successivi. Documentato a partire dal [progetto di continuazione di BASIC-256 v2.1](https://github.com/uglymike17/basic256).
