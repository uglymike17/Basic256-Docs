---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (Anweisung)

### Format

**soundpause** *Player#*

### Beschreibung

Hält die Wiedergabe einer Klanginstanz an; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt. Die Wiedergabeposition bleibt erhalten; mit **soundplay** *Player#* geht es an derselben Stelle weiter.

Eine eigene Anweisung zum Fortsetzen gibt es nicht – [SoundPlay](./soundplay.md) mit einer *Player#* startet einen gestoppten Player oder setzt einen angehaltenen fort.

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # Wiedergabe anhalten
    pause 1.0
    soundplay music      # dort weitermachen, wo sie aufgehört hat

### Siehe auch

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
