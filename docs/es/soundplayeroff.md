---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Instrucción)

### Formato

**soundplayeroff** *reproductor#*\
**soundplayeroff**

### Descripción

Convierte un reproductor creado con [SoundPlayer](./soundplayer.md) en un sonido normal: se detiene y después se libera, de modo que se limpia automáticamente como cualquier sonido terminado en lugar de mantenerse vivo para reutilizarlo. *reproductor#* es el identificador entero que devuelve [SoundPlayer](./soundplayer.md); sin argumento se usa el último sonido reproducido.

Úsala para liberar un reproductor que ya no necesitas sin apagar todo el sistema de sonido (compárala con el código 3 de [SoundSystem](./soundsystem.md), que lo libera todo).

### Ejemplo

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # detener y liberar este reproductor

### Véase también

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Disponibilidad

BASIC-256 2.0 y posteriores. Documentada a partir del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
