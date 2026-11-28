---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (Fonction)

### Format

**soundload** ( *nom_fichier* )\
**soundload** ( *url* )\
**soundload** ( *fréquence*, *durée* )\
**soundload** ( [tableau\[](./arrays.md)\] )

retourne une [expression_chaîne](./stringexpressions.md)

### Description

Crée à l’avance une ressource sonore réutilisable, sans la jouer. Le fichier est lu entièrement en mémoire (ou l’URL est téléchargée) **une seule fois**, les données sont stockées sous un identifiant, et cet identifiant est retourné sous forme de chaîne. Rien n’est joué et aucune instance de lecteur n’est créée.

La chaîne de ressource retournée peut être passée à [Sound](./sound.md), [SoundPlay](./soundplay.md) ou [SoundPlayer](./soundplayer.md), ce qui évite de relire ou de retélécharger le même son à chaque fois. C’est l’outil idéal pour un effet sonore déclenché sans cesse dans la boucle d’un jeu, ou pour une URL qu’on ne veut pas télécharger de nouveau. En contrepartie, les données restent en mémoire.

- **soundload(** *nom_fichier* **)** — charge depuis un chemin de fichier local.
- **soundload(** *url* **)** — charge depuis une URL http, https ou ftp.
- **soundload(** *fréquence*, *durée* **)** — génère une ressource contenant un son (fréquence en Hz, durée en millisecondes). Un tableau de paires fréquence/durée est également accepté.

Si le fichier est introuvable ou ne peut pas être téléchargé, une chaîne vide est retournée et l’erreur ERROR_SOUNDFILE est déclenchée.

### Exemple

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # joué directement depuis la mémoire à chaque fois
        pause 1.0
    next n

### Voir Aussi

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### Disponibilité

BASIC-256 2.0 et versions ultérieures. Documenté par le [projet de continuation BASIC-256 v2.1](https://github.com/uglymike17/basic256).
