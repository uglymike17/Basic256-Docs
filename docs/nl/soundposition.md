---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (Functie)

### Formaat

**soundposition** ( *speler#* )

geeft [decimale_uitdrukking](./floatexpressions.md) terug

### Beschrijving

Geeft de huidige afspeelpositie van een geluid terug, in seconden. *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we zijn " + soundposition(music) + " seconden ver"

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
