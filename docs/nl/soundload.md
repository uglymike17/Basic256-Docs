---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Functie)

### Formaat

**soundload** ( *bestandsnaam* )\
**soundload** ( *url* )\
**soundload** ( *frequentie*, *duur* )\
**soundload** ( [tabel\[](./arrays.md)\] )

geeft [tekst_uitdrukking](./stringexpressions.md) terug

### Beschrijving

Maakt vooraf een geluidsbron die je opnieuw kan gebruiken, zonder ze af te spelen. Het bestand wordt **één keer** helemaal in het geheugen gelezen (of de URL wordt gedownload), de bytes worden onder een naam bewaard en die naam krijg je terug als string. Er wordt niets afgespeeld en er wordt geen speler gemaakt.

De string die je terugkrijgt, kan je doorgeven aan [Sound](./sound.md), [SoundPlay](./soundplay.md) of [SoundPlayer](./soundplayer.md), zodat hetzelfde geluid niet telkens opnieuw gelezen of gedownload moet worden. Dat is ideaal voor een geluidseffect dat je in een spel steeds opnieuw laat horen, of voor een URL die je niet nog eens wilt downloaden. Het nadeel is dat de bytes in het geheugen blijven.

- **soundload(** *bestandsnaam* **)** — laadt uit een bestand op de computer.
- **soundload(** *url* **)** — laadt van een URL met http, https of ftp.
- **soundload(** *frequentie*, *duur* **)** — maakt een bron met een toon (frequentie in Hz, duur in milliseconden). Een tabel met paren frequentie/duur kan ook.

Kan het bestand niet gevonden of opgehaald worden, dan krijg je een lege string terug en de fout ERROR_SOUNDFILE.

### Voorbeeld

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # speelt elke keer rechtstreeks uit het geheugen
        pause 1.0
    next n

### Zie ook

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Beschikbaarheid

BASIC-256 2.0 en later. Gedocumenteerd vanuit het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
