---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (Opdracht)

### Formaat

**soundplay** *bestandsnaam*\
**soundplay** *url*\
**soundplay** *bron*\
**soundplay** *speler#*\
**soundplay** [tabel\[](./arrays.md)\]\
**soundplay** [{ frequentie1, duur1, frequentie2, duur2, ... }](./lists.md)

### Beschrijving

Maakt een geluid, start het en gaat meteen verder zonder te wachten tot het uitgespeeld is. Je kan vier soorten argumenten gebruiken:

1. een *bron*-string uit [SoundLoad](./soundload.md) — speelt af vanuit de bytes in het geheugen
2. een gewone *bestandsnaam* of *url* — de media worden rechtstreeks van de schijf of het netwerk gelezen
3. een *speler#* uit [SoundPlayer](./soundplayer.md) — start dat bestaande geluid (of speelt het verder als het gepauzeerd was)
4. een tabel of lijst met paren frequentie/duur — speelt gemaakte tonen (zie [Sound](./sound.md))

[Sound](./sound.md) is de tweelingbroer van **soundplay** die wacht — dezelfde argumenten, maar het programma wacht tot het geluid gedaan is voordat de volgende regel uitgevoerd wordt.

**Let op:** elke **soundplay** met een string maakt een *nieuw* geluid met een nieuw id. Gebruik je het in een lus, dan stapelen de geluiden zich op — tot 100, daarna krijg je de fout ERROR_TOOMANYSOUNDS. Speel je af via een *speler#* van [SoundPlayer](./soundplayer.md), dan wordt steeds hetzelfde geluid opnieuw gebruikt.

### Voorbeeld

    res$ = soundload("bounce.mp3")
    soundplay res$          # gaat meteen verder
    print "playing..."
    soundwait               # wacht tot het gedaan is

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
