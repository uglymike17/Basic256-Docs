---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (Anweisung)

### Format

**soundseek** *Player#*, *Position*

### Beschreibung

Setzt die Wiedergabeposition einer Klanginstanz auf *Position* Sekunden ab dem Anfang. *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt; *Position* ist ein [numerischer Ausdruck](./numericexpressions.md) in Sekunden (Bruchzahlen erlaubt).

Bei manchen Medien lässt sich die Position nicht schon im ersten Moment der Wiedergabe setzen; dann wartet der Interpreter kurz (bis zu zwei Sekunden), bis es möglich ist.

### Beispiel

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # 30 Sekunden vorspringen
    print soundposition(music)

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
