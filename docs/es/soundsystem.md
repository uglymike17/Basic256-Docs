---
title: "SoundSystem"
sidebar_label: "SoundSystem"
---

## SoundSystem (Instrucción)

### Formato

**soundsystem** *código*

### Descripción

Envía una orden que afecta a **todos** los sonidos y reproductores a la vez. *código* es un entero:

| Código | Acción |
|------|-------------------------------------------------------------|
| 0 | Detener todos los sonidos que se están reproduciendo |
| 1 | Reproducir / reanudar todos los sonidos pausados con el código 2 |
| 2 | Pausar todos los sonidos que se están reproduciendo |
| 3 | Detener y borrar todos los sonidos y reproductores |
| 4 | Reproducir / reanudar todos los sonidos en pausa |

El código 3 es el más completo: libera todas las instancias de sonido y todos los reproductores, y la memoria que ocupan.

### Ejemplo

    soundsystem 2      # pausarlo todo
    pause 1.0
    soundsystem 1      # reanudarlo todo
    # ... al terminar ...
    soundsystem 3      # detener y liberar todos los sonidos

### Véase también

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayerOff](./soundplayeroff.md), [SoundStop](./soundstop.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
