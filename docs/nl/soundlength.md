---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (Functie)

### Formaat

**soundlength**\
**soundlength** ( *speler#* )

geeft [decimale_uitdrukking](./floatexpressions.md) terug

### Beschrijving

Geeft de lengte (duur) van een geluid terug, in seconden.

- **soundlength** zonder argument geeft de lengte van het geluid dat het laatst gestart werd.
- **soundlength(** *speler#* **)** geeft de lengte van een bepaald geluid, waarbij *speler#* het gehele id is dat [SoundPlayer](./soundplayer.md) teruggaf.

Bij sommige media is de duur nog niet bekend op het moment dat het afspelen begint; dan wacht de interpreter even (tot twee seconden) tot de media de duur doorgeven.

### Voorbeeld

    soundplay "song.mp3"
    print "dit liedje duurt " + soundlength + " seconden"

### Zie ook

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
