---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Opdracht)

### Formaat

**soundpause** *speler#*

### Beschrijving

Pauzeert het afspelen van een geluid; *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf. De afspeelpositie wordt bewaard: met **soundplay** *speler#* speel je verder vanaf dezelfde plaats.

Er is geen aparte opdracht om verder te spelen — [SoundPlay](./soundplay.md) met een *speler#* start een gestopte speler of speelt een gepauzeerde verder.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # zet het afspelen stil
    pause 1.0
    soundplay music      # speel verder waar het gestopt was

### Zie ook

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
