---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (Functie)

### Formaat

**soundid**

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Geeft het id terug van het geluid dat het laatst gestart werd. Het is hetzelfde id dat [SoundPlayer](./soundplayer.md) teruggeeft, maar zo kan je ook het id te pakken krijgen van een geluid dat je met de eenvoudigere opdracht [SoundPlay](./soundplay.md) gestart hebt. Daarna kan je het aanspreken met [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) en de andere functies die een *speler#* gebruiken.

### Voorbeeld

    soundplay "song.mp3"
    music = soundid          # onthoud het id van wat net gestart is
    pause 2.0
    print soundposition(music)
    soundstop music

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
