---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (Anweisung)

### Format

**soundplayeroff** *Player#*\
**soundplayeroff**

### Beschreibung

Macht aus einem mit [SoundPlayer](./soundplayer.md) angelegten Player wieder einen gewöhnlichen Klang: Er wird gestoppt und dann freigegeben, sodass er wie jeder beendete Klang automatisch aufgeräumt wird, statt für eine spätere Wiederverwendung erhalten zu bleiben. *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt; ohne Argument wird der zuletzt gespielte Klang verwendet.

So gibst du einen Player frei, den du nicht mehr brauchst, ohne das ganze Tonsystem herunterzufahren (vergleiche [SoundSystem](./soundsystem.md) mit Code 3, der alles freigibt).

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # diesen Player stoppen und freigeben

### Siehe auch

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
