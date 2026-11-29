---
title: "SoundHarmonics"
sidebar_label: "SoundHarmonics"
---

## SoundHarmonics (Instrucción)

### Formato

**soundharmonics** *armónico*, *amplitud*\
**soundharmonics** [array\[](./arrays.md)\]\
**soundharmonics**

### Descripción

Añade armónicos a los tonos generados mezclando múltiplos enteros de la frecuencia fundamental, lo que da un timbre más rico. Afecta a los tonos generados *después* de llamarla.

- *armónico* es un entero de 1 o más: 1 es la fundamental (la propia nota), 2 es una octava más arriba, 3 es una octava y una quinta, etc.
- *amplitud* es la fuerza relativa de ese armónico, de 0.0 a 1.0.

La fundamental (armónico 1) siempre existe y puede tener cualquier amplitud, incluida 0.0. Poner cualquier *otro* armónico a amplitud 0.0 lo quita.

**Forma de array**: fija varios a la vez como parejas *armónico, amplitud*: `h1, a1, h2, a2, ...` (una sola fila, o un array de dos columnas).

**Sin argumentos**: borra todos los armónicos añadidos y deja solo la fundamental.

### Ejemplo

    soundharmonics 2, 0.5       # añadir la octava a media fuerza
    soundharmonics 3, 0.25      # añadir la quinta por encima
    sound 220, 1000
    soundharmonics              # volver a un tono puro

    rem lo mismo, fijado de una vez
    soundharmonics {2, 0.5, 3, 0.25}
    sound 220, 1000

### Véase también

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundWaveform](./soundwaveform.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
