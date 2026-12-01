---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Anweisung)

### Format

**soundfade** *Player#*, *Lautstärke*, *Sekunden*\
**soundfade** *Player#*, *Lautstärke*, *Sekunden*, *Verzögerung*\
**soundfade** *Ressource*, *Lautstärke*, *Sekunden*, *Verzögerung*

### Beschreibung

Ändert die Lautstärke eines Klangs innerhalb von *Sekunden* allmählich auf eine neue Ziel-*Lautstärke*, wahlweise nach einer *Verzögerung* von einigen Sekunden, bevor die Blende beginnt. *Sekunden* und *Verzögerung* werden in Sekunden angegeben und dürfen Bruchzahlen sein.

- *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.
- *Ressource* ist eine Kennung von [SoundLoad](./soundload.md); die Blende wird vorgemerkt und angewendet, wenn diese Ressource das nächste Mal gespielt wird.
- *Lautstärke* ist der Zielpegel, 0 (stumm) bis 10 (voll); Werte außerhalb dieses Bereichs werden begrenzt.

Sind *Sekunden* und *Verzögerung* beide kürzer als etwa 25 ms, wird die Änderung sofort angewendet, genau wie bei [SoundVolume](./soundvolume.md). Bei der Form mit drei Argumenten beginnt die Blende ohne Verzögerung.

### Beispiel

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # in 3 Sekunden auf volle Lautstärke einblenden
    # ... später ...
    soundfade music, 0, 2.0, 5.0    # nach 5 s in 2 s ausblenden

### Siehe auch

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
