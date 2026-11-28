---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (Opdracht)

### Formaat

**soundstop** *speler#*

### Beschrijving

Stopt het afspelen van een geluid; *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf. Anders dan bij [SoundPause](./soundpause.md) wordt de afspeelpositie niet bewaard: speel je het geluid opnieuw af, dan begint het weer vooraan.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # begint opnieuw vanaf het begin

### Zie ook

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
