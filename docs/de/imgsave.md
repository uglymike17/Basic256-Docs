---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave (Anweisung)

### Format

**imgsave** [Dateiname](./stringexpressions.md)\
**imgsave** ( [Dateiname](./stringexpressions.md) )\
**imgsave** [Dateiname](./stringexpressions.md), [Bildtyp](./stringexpressions.md)\
**imgsave** ( [Dateiname](./stringexpressions.md), [Bildtyp](./stringexpressions.md) )

### Beschreibung

Speichert den aktuellen Inhalt des Grafikfensters in einer Bilddatei.\
Standardmäßig wird das Bild als PNG-Datei (Portable Network Graphics) gespeichert. Optional kannst du als Bildtyp „BMP“, „JPG“, „JPEG“ oder „PNG“ angeben.

| Rückgabewerte |       |
|---------------|-------|
| Konstante     | Wert  |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

Manchmal werden Bilder mit „schwarzer“ Füllung gespeichert, wo auf dem Bildschirm nichts gezeichnet war. Das liegt daran, dass die Anweisung [CLG](./clg.md) den Hintergrund auf die Farbe „clear“ (durchsichtig) setzt. Beim Speichern wird die Durchsichtigkeit zu Schwarz. Ändere deine CLG-Anweisung so:

    clg white

### Beispiel

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### Berechtigungen

Die Datei, die geschrieben wird, wird geprüft. Speichern im eigenen Ordner des
Programms oder darunter geschieht ohne Rückfrage; beim Speichern an anderer Stelle
auf dem Computer wird der Benutzer um Erlaubnis gefragt, und lehnt er ab, scheitert
die Anweisung mit `ERROR_PERMISSION`. Siehe [Datei- und Ordnerberechtigungen](./filepermissions.md).

### Siehe auch

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### Versionsgeschichte

|            |                                  |
|------------|----------------------------------|
| 0.9.6.45   | Neu in dieser Version            |
| 1.99.99.58 | Benannte Konstanten hinzugefügt  |
