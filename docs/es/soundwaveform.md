---
title: "SoundWaveform"
sidebar_label: "SoundWaveform"
---

## SoundWaveform (Instrucción)

### Formato

**soundwaveform** *número*\
**soundwaveform** [array\[](./arrays.md)\]\
**soundwaveform** [array\[](./arrays.md)\], *lógica*

### Descripción

Elige la forma de la onda con la que [Sound](./sound.md), [SoundPlay](./soundplay.md) y [SoundLoad](./soundload.md) generan los tonos. Afecta a los tonos generados *después* de llamarla; no tiene efecto sobre los archivos multimedia ni sobre los sonidos en bruto.

**Formas de onda integradas**: pasa un *número*:

| Número | Forma de onda |
|--------|----------|
| 0 | Senoidal (por defecto) |
| 1 | Cuadrada |
| 2 | Triangular |
| 3 | Diente de sierra |
| 4 | Pulso |

**Forma de onda propia**: pasa un array de una dimensión que describe un ciclo completo de la onda. Hay dos interpretaciones, que se eligen con el indicador opcional *lógica* (por defecto falso / desactivado):

- *lógica* desactivada: el array es una lista de valores de amplitud en bruto (cada uno de -1.0 a 1.0) tomados a intervalos iguales a lo largo de un ciclo. Pasar exactamente [SoundSampleRate](./soundsamplerate.md) valores define el ciclo muestra a muestra.
- *lógica* activada: el array es una lista de puntos *amplitud, longitud* (`a1, lon1, a2, lon2, ...`); la onda se dibuja interpolando líneas rectas entre las amplitudes, y cada tramo recibe su longitud relativa.

### Ejemplo

    soundwaveform 1        # onda cuadrada
    sound 440, 500

    rem triangular propia a partir de puntos (forma lógica)
    soundwaveform {-1, 1, 1, 1, -1, 0}, true
    sound 440, 500

    soundwaveform 0        # volver a la senoidal por defecto

### Véase también

[Sound](./sound.md), [SoundEnvelope](./soundenvelope.md), [SoundHarmonics](./soundharmonics.md), [SoundLoadRaw](./soundloadraw.md), [SoundSampleRate](./soundsamplerate.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
