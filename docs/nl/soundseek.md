---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Opdracht)

### Formaat

**soundseek** *speler#*, *positie*

### Beschrijving

Verplaatst de afspeelpositie van een geluid naar *positie* seconden na het begin. *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf; *positie* is een [numerieke_uitdrukking](./numericexpressions.md) in seconden (breuken mogen).

Bij sommige media kan je niet verspringen op het moment dat het afspelen net begint; dan wacht de interpreter even (tot twee seconden) tot dat wel kan.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # spring naar 30 seconden
    print soundposition(music)

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
