---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (Opdracht)

### Formaat

**soundvolume** *speler#*, *volume*\
**soundvolume** *bron*, *volume*

### Beschrijving

Stelt het volume in van één geluid, zonder de andere geluiden of het hoofdvolume ([Volume](./volume.md)) te veranderen. *volume* gaat van 0 (stil) tot 10 (vol volume); waarden daarbuiten worden op de grens gezet.

- **soundvolume** *speler#*, *volume* — stelt het volume in van een bepaald geluid, waarbij *speler#* het gehele id is dat [SoundPlayer](./soundplayer.md) teruggaf.
- **soundvolume** *bron*, *volume* — stelt het standaardvolume in voor een bron die met [SoundLoad](./soundload.md) geladen werd; elke keer dat die bron daarna speelt, begint ze op dit volume. Is er geen bron met die naam geladen, dan krijg je de fout ERROR_SOUNDRESOURCE.

### Voorbeeld

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # deze bron speelt voortaan stil
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # alleen dit geluid

### Zie ook

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
