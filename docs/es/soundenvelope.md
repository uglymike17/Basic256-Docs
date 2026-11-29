---
title: "SoundEnvelope"
sidebar_label: "SoundEnvelope"
---

## SoundEnvelope (Instrucción)

### Formato

**soundenvelope** *ataque*, *caída*, *sostenimiento*, *liberación*\
**soundenvelope** [array\[](./arrays.md)\]\
**soundenvelope**

### Descripción

Da forma al volumen de los tonos generados a lo largo de su duración, en lugar de reproducirlos a un nivel constante. Afecta a los tonos generados *después* de llamarla.

**Forma de cuatro valores (ADSR)**, la envolvente de amplitud clásica:

- *ataque*: tiempo, en milisegundos, para subir del silencio a la amplitud máxima.
- *caída*: tiempo, en milisegundos, para bajar de la amplitud máxima al nivel de sostenimiento.
- *sostenimiento*: la amplitud mantenida, de 0.0 a 1.0.
- *liberación*: tiempo, en milisegundos, para pasar del nivel de sostenimiento al silencio al final.

**Forma de array**: una envolvente propia dada como puntos alternos *nivel, duración*, que termina con un nivel y luego un tiempo de liberación: `nivel0, dur0, nivel1, dur1, ..., nivelN, liberación`. Los niveles van de 0.0 a 1.0 y las duraciones están en milisegundos. Por eso el array siempre tiene un número par de valores, al menos cuatro. La amplitud cambia en línea recta entre niveles consecutivos.

**Sin argumentos**: quita la envolvente, de modo que los tonos vuelven a sonar con amplitud constante.

### Ejemplo

    soundenvelope 50, 100, 0.6, 200    # ataque 50ms, caída 100ms,
                                       # sostenimiento 0.6, liberación 200ms
    sound 440, 1000
    soundenvelope                      # volver a tonos planos

### Véase también

[Sound](./sound.md), [SoundHarmonics](./soundharmonics.md), [SoundWaveform](./soundwaveform.md), [Volume](./volume.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
