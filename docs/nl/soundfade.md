---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (Opdracht)

### Formaat

**soundfade** *speler#*, *volume*, *seconden*\
**soundfade** *speler#*, *volume*, *seconden*, *wachttijd*\
**soundfade** *bron*, *volume*, *seconden*, *wachttijd*

### Beschrijving

Verandert het volume van een geluid geleidelijk naar een nieuw *volume*, in *seconden* seconden, en wacht eventueel eerst *wachttijd* seconden voordat het begint. *seconden* en *wachttijd* zijn allebei in seconden en mogen breuken zijn.

- *speler#* is het gehele id dat [SoundPlayer](./soundplayer.md) teruggaf.
- *bron* is de naam van een bron uit [SoundLoad](./soundload.md); de overgang wordt klaargezet en uitgevoerd de volgende keer dat die bron speelt.
- *volume* is het volume dat je wilt bereiken, van 0 (stil) tot 10 (vol); waarden daarbuiten worden op de grens gezet.

Zijn *seconden* en *wachttijd* allebei korter dan ongeveer 25 ms, dan verandert het volume meteen, net zoals bij [SoundVolume](./soundvolume.md). Gebruik je de vorm met drie argumenten, dan begint de overgang zonder wachttijd.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # in 3 seconden naar vol volume
    # ... later ...
    soundfade music, 0, 2.0, 5.0    # na 5 s in 2 s uitdoven

### Zie ook

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
