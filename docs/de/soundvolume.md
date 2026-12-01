---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Anweisung)

### Format

**soundvolume** *Player#*, *Lautstärke*\
**soundvolume** *Ressource*, *Lautstärke*

### Beschreibung

Setzt die Lautstärke eines einzelnen Klangs, ohne andere Klänge oder die Gesamtlautstärke [Volume](./volume.md) zu beeinflussen. *Lautstärke* reicht von 0 (stumm) bis 10 (volle Lautstärke); Werte außerhalb dieses Bereichs werden begrenzt.

- **soundvolume** *Player#*, *Lautstärke* – setzt die Lautstärke einer bestimmten Klanginstanz; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.
- **soundvolume** *Ressource*, *Lautstärke* – setzt die voreingestellte Lautstärke für eine mit [SoundLoad](./soundload.md) geladene Ressource; jede spätere Wiedergabe dieser Ressource beginnt mit dieser Lautstärke. Ist keine Ressource mit dieser Kennung geladen, wird ERROR_SOUNDRESOURCE ausgelöst.

### Beispiel

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # spätere Wiedergaben dieser Ressource sind leise
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # nur diese Instanz

### Siehe auch

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
