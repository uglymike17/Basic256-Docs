---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (Functie)

### Formaat

**soundplayer** ( *bestandsnaam* )\
**soundplayer** ( *url* )\
**soundplayer** ( *bron* )\
**soundplayer** ( [tabel\[](./arrays.md)\] )

geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Maakt een geluid klaar **zonder het te starten** en geeft zijn *speler#* terug. Dat id heb je nodig als je later een bepaald geluid wilt aanspreken — [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) en hun vrienden gebruiken allemaal dit gehele id.

Anders dan [SoundPlay](./soundplay.md) met een string (die bij elke aanroep een nieuw geluid maakt) is een speler één geluid dat je opnieuw kan gebruiken: starten, pauzeren en stoppen gaat altijd over hetzelfde geluid.

### Voorbeeld

    music = soundplayer("song.mp3")
    soundplay music         # start het
    pause 2.0
    soundpause music        # pauzeer het
    pause 1.0
    soundplay music         # speel verder waar het gepauzeerd was
    soundwait music         # wacht tot het einde

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
