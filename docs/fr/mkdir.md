---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (Instruction)

### Format

**mkdir** [expression_chaîne](./stringexpressions.md)\
**mkdir** ( [expression_chaîne](./stringexpressions.md) )

### Description

Crée un répertoire (dossier) dans le répertoire de travail courant. Si le répertoire existe déjà, aucune erreur n’est affichée.

### Permissions

Le dossier à créer est vérifié. Un dossier situé dans le dossier du programme
est créé sans poser de question ; pour un dossier ailleurs sur l’ordinateur,
l’autorisation de l’utilisateur est demandée, et l’instruction échoue avec
`ERROR_PERMISSION` en cas de refus. Voir [Permissions des fichiers et dossiers](./filepermissions.md).

Il n’existe pas d’instruction `rmdir` correspondante pour supprimer un dossier ;
utilisez [System](./system.md).

### Voir Aussi

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historique

|          |                         |
|----------|-------------------------|
| 2.0.0.12 | Nouveau dans la version |
