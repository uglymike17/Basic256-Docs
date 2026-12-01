---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Funktion)

### Format

**soundload** ( *Dateiname* )\
**soundload** ( *URL* )\
**soundload** ( *Frequenz*, *Dauer* )\
**soundload** ( [Array\[](./arrays.md)\] )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Legt vorab eine wiederverwendbare Klangressource an, ohne sie abzuspielen. Die Datei wird **einmal** vollständig in den Speicher gelesen (bzw. die URL heruntergeladen), die Bytes werden unter einer Kennung gespeichert, und diese Kennung wird als Zeichenkette zurückgegeben. Es wird nichts abgespielt und keine Player-Instanz angelegt.

Die zurückgegebene Ressourcen-Zeichenkette kann an [Sound](./sound.md), [SoundPlay](./soundplay.md) oder [SoundPlayer](./soundplayer.md) übergeben werden, damit derselbe Klang nicht jedes Mal neu gelesen oder neu geholt werden muss. Das ist das richtige Werkzeug für einen Soundeffekt, der in einer Spielschleife immer wieder ausgelöst wird, oder für eine URL, die du nicht nochmal herunterladen willst. Der Preis ist, dass die Bytes im Speicher bleiben.

- **soundload(** *Dateiname* **)** – lädt aus einem lokalen Dateipfad.
- **soundload(** *URL* **)** – lädt von einer http-, https- oder ftp-URL.
- **soundload(** *Frequenz*, *Dauer* **)** – erzeugt eine Tonressource (Frequenz in Hz, Dauer in Millisekunden). Ebenso wird ein Array aus Paaren von Frequenz und Dauer akzeptiert.

Kann die Datei nicht gefunden oder geholt werden, wird eine leere Zeichenkette zurückgegeben und ERROR_SOUNDFILE ausgelöst.

### Beispiel

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # spielt jedes Mal direkt aus dem Arbeitsspeicher
        pause 1.0
    next n

### Siehe auch

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Verfügbarkeit

BASIC-256 2.0 und neuer. Dokumentiert anhand des [BASIC-256 v2.1 continuation project](https://github.com/uglymike17/basic256).
