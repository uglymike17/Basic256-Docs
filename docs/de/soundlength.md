---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Funktion)

### Format

**soundlength**\
**soundlength** ( *Player#* )

gibt [Gleitkomma_Ausdruck](./floatexpressions.md) zurück

### Beschreibung

Gibt die Länge (Dauer) eines Klangs in Sekunden zurück.

- **soundlength** ohne Argument gibt die Länge des zuletzt gespielten Klangs zurück.
- **soundlength(** *Player#* **)** gibt die Länge einer bestimmten Klanginstanz zurück; *Player#* ist die ganzzahlige Kennung, die [SoundPlayer](./soundplayer.md) zurückgibt.

Bei manchen Medien ist die Dauer nicht schon im ersten Moment der Wiedergabe bekannt; dann wartet der Interpreter kurz (bis zu zwei Sekunden), bis das Medium sie meldet.

### Beispiel

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### Siehe auch

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
