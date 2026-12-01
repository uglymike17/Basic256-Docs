---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave

### Formato

**imgsave** [nome_file](./stringexpressions.md)\
**imgsave** ( [nome_file](./stringexpressions.md) )\
**imgsave** [nome_file](./stringexpressions.md), [tipo_immagine](./stringexpressions.md)\
**imgsave** ( [nome_file](./stringexpressions.md), [tipo_immagine](./stringexpressions.md) )

### Descrizione

Salva la finestra grafica corrente in un file immagine.\
Per impostazione predefinita l'immagine viene salvata come file Portable Network Graphics (PNG). Puoi indicare facoltativamente il tipo di immagine “BMP”, “JPG”, “JPEG” o “PNG”.

| Valori restituiti |        |
|---------------|--------|
| Costante      | Valore |
| IMAGETYPE_BMP | “BMP”  |
| IMAGETYPE_JPG | “JPG”  |
| IMAGETYPE_PNG | “PNG”  |

A volte le immagini vengono salvate con un riempimento “nero” dove lo schermo non era stato disegnato. È causato dall'istruzione [CLG](./clg.md), che imposta lo sfondo al colore “clear” (trasparente). Quando l'immagine viene salvata, la trasparenza diventa nera. Cambia l'istruzione CLG così:

    clg white

### Esempio

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### Permessi

Il file che viene scritto viene controllato. Salvare nella cartella del programma, o sotto di essa, avviene senza domande; salvare in un altro punto del computer chiede il permesso dell'utente, e l'istruzione fallisce con `ERROR_PERMISSION` se il permesso viene negato. Vedi [Permessi su file e cartelle](./filepermissions.md).

### Vedi anche

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### Cronologia

|            |                       |
|------------|-----------------------|
| 0.9.6.45 | Nuovo in questa versione |
| 1.99.99.58 | Aggiunte le costanti con nome |
