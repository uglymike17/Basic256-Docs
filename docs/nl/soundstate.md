---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (Functie)

### Formaat

**soundstate** ( *speler#* )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft de afspeeltoestand van een geluid terug. *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf.

| Waarde | Betekenis                     |
|--------|-------------------------------|
| 0      | gestopt (of klaar met spelen) |
| 1      | speelt                        |
| 2      | gepauzeerd                    |

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "afspelen afgelopen"

### Zie ook

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
