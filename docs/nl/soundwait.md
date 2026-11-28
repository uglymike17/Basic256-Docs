---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (Opdracht)

### Formaat

**soundwait**\
**soundwait** *speler#*

### Beschrijving

Laat het programma wachten tot het geluid uitgespeeld is, terwijl de toepassing (en de gebeurtenislus van het geluidssysteem) blijft werken — zo hoor je het geluid helemaal tot het einde.

- **soundwait** zonder argument wacht op het geluid dat het laatst gestart werd.
- **soundwait** *speler#* wacht op een bepaald geluid, waarbij *speler#* het gehele id is dat [SoundPlayer](./soundplayer.md) teruggaf.

Een oplossing die op elk geluidssysteem werkt is `pause soundlength`: het programma wacht dan zo lang als het fragment duurt, terwijl de speler op de achtergrond verder speelt.

### Voorbeeld

    soundplay "song.mp3"
    print "wachten tot het liedje gedaan is..."
    soundwait
    print "done."

### Zie ook

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
