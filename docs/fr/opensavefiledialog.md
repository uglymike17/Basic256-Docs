---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (Fonction) et SaveFileDialog (Fonction)

### Format

**openfiledialog** ( [message](./stringexpressions.md), [chemin](./stringexpressions.md), [filtre](./stringexpressions.md) )\
**savefiledialog** ( [message](./stringexpressions.md), [chemin](./stringexpressions.md), [filtre](./stringexpressions.md) )\
retourne un [nom_fichier](./stringexpressions.md), ou “” si aucun fichier n’a été choisi.

### Description

Affiche une boîte de dialogue système qui permet à l’utilisateur de choisir un fichier existant (ouvrir/enregistrer) ou un nouveau nom de fichier (enregistrer). La fonction a trois paramètres : 1) un message affiché en haut de la boîte de dialogue, 2) le chemin ou le nom de fichier sur lequel la boîte de dialogue s’ouvre, et 3) une chaîne contenant des filtres pour des types de fichiers particuliers.

Si le chemin est la chaîne vide ’’, c’est le dossier courant qui s’ouvre. Les filtres s’écrivent sous la forme “nom (\*.ext \*.ext…)” ; pour en indiquer plusieurs, séparez-les par deux points-virgules.

#### - Exemple

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Fichiers texte (*.txt);;Fichiers XML (*.xml)")
    print f

### Permissions

Un chemin retourné par l’une de ces fonctions a été choisi par l’utilisateur, et
peut ensuite être ouvert sans autre question, même s’il se trouve en dehors du
dossier du programme. C’est la bonne façon, pour un programme, de travailler sur
un fichier situé ailleurs sur l’ordinateur. Voir [Permissions des fichiers et dossiers](./filepermissions.md).

### Voir Aussi

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Nouveau dans la version

2.0.0.6
