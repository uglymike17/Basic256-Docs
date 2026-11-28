---
title: "Permissions de fichier"
sidebar_label: "Permissions de fichier"
---

## Permissions des fichiers et dossiers

### Description

Les programmes BASIC-256 sont partagés, téléchargés et échangés, et sont souvent exécutés par quelqu’un qui ne les a pas écrits et ne les a pas lus. Pour qu’un programme ne puisse pas, en silence, endommager, supprimer ou lire des fichiers ailleurs sur l’ordinateur, chaque instruction qui désigne un fichier ou un dossier est vérifiée avant de s’exécuter.

**Un programme peut utiliser librement son propre dossier.** Le dossier depuis lequel le programme a été chargé, ainsi que tous les dossiers qu’il contient, appartiennent au programme. Créer, lire, écrire et supprimer des fichiers à cet endroit se fait sans aucune question. La plupart des programmes ne touchent à rien d’autre et ne sont pas du tout concernés.

Lancé depuis l’IDE, ce dossier est celui dans lequel le fichier du programme est enregistré. Lancé depuis la ligne de commande, c’est le dossier dans lequel vous vous trouviez au démarrage de BASIC-256.

**Tout ce qui se trouve hors de ce dossier relève de la décision de l’utilisateur**, pas de celle du programme.

### Instructions vérifiées

| Instruction                                              | Ce qui est vérifié                                                        |
|----------------------------------------------------------|---------------------------------------------------------------------------|
| [Open](./open.md), [Openb](./open.md)                    | le fichier ouvert                                                         |
| [Kill](./kill.md)                                        | le fichier supprimé                                                       |
| [MkDir](./mkdir.md)                                      | le dossier créé                                                           |
| [ImgSave](./imgsave.md)                                  | le fichier image écrit                                                    |
| [DbOpen](./dbopen.md)                                    | le fichier de base de données ouvert                                      |
| [DbExecute](./dbexecute.md), [DbOpenSet](./dbopenset.md) | le fichier désigné par une instruction `ATTACH DATABASE` ou `VACUUM INTO` |

### Instructions non vérifiées

[Read](./read.md), [Readline](./readline.md), [Readbyte](./readbyte.md), [Write](./write.md), [Writeline](./writeline.md), [Writebyte](./writebyte.md), [Seek](./seek.md), [Reset](./reset.md), [Close](./close.md), [Eof](./eof.md) et [Size](./size.md) ne sont **pas** vérifiées à part. Elles travaillent toutes sur un fichier déjà ouvert par [Open](./open.md), et la décision a été prise à ce moment-là. Un programme qui écrit dix mille lignes ne reçoit qu’une question au plus, lors de l’ouverture du fichier.

[Exists](./exists.md), [Dir](./dir.md), [Currentdir](./currentdir.md) et [Changedir](./changedir.md) ne lisent ni ne modifient le contenu d’aucun fichier et ne sont pas vérifiées.

### Comment l’autorisation est demandée

Dans l’IDE, un programme qui sort de son dossier fait apparaître une fenêtre indiquant le chemin complet qu’il essaie d’utiliser, avec trois réponses :

| Réponse                                               | Signification                                                                               |
|-------------------------------------------------------|---------------------------------------------------------------------------------------------|
| Ne pas autoriser (*Don't allow*)                      | L’instruction échoue avec une erreur. C’est la réponse par défaut si la fenêtre est fermée. |
| Autoriser une fois (*Allow once*)                     | Cette instruction-là s’exécute. La suivante pose à nouveau la question.                     |
| Autoriser pour cette exécution (*Allow for this run*) | Plus aucune question n’est posée jusqu’à l’arrêt du programme.                              |

Il n’y a volontairement pas de « ne plus me demander » ici : la réponse la plus large proposée prend fin avec le programme.

Une réponse durable se règle dans les **Préférences**, onglet Avancé, sous *Autoriser les fichiers hors du dossier du programme* :

| Réglage                               | Signification                                                                   |
|---------------------------------------|---------------------------------------------------------------------------------|
| Ne pas autoriser                      | Sortir du dossier échoue toujours.                                              |
| Demander confirmation à l’utilisateur | La fenêtre ci-dessus apparaît. C’est le réglage par défaut.                     |
| Autoriser                             | Aucune vérification ; n’importe quel fichier de l’ordinateur peut être utilisé. |

Les Préférences peuvent être protégées par un mot de passe : une école ou un parent peut ainsi faire ce réglage une fois pour toutes.

Lancé depuis la ligne de commande avec `-s` ou `--silent`, il n’y a personne à qui poser la question : un programme qui sort de son dossier est donc refusé.

Dans la version navigateur, il n’y a aucune vérification. Les fichiers qu’y voit un programme sont propres au navigateur et à cette page, et ne peuvent de toute façon pas atteindre le reste de l’ordinateur.

### Bon à savoir

**[Changedir](./changedir.md) ne déplace pas la limite.** Le dossier qu’un programme peut utiliser est fixé au démarrage du programme. `changedir` change le répertoire de travail, si bien qu’un simple nom de fichier sera cherché ailleurs, mais la zone que le programme a le droit d’utiliser ne le suit pas.

**Les chemins sont résolus avant d’être vérifiés.** `"../../salaires.txt"` est ramené au fichier réel qu’il désigne, de même que les raccourcis et les liens symboliques. Un chemin qui sort du dossier puis y revient — par exemple `"images/../notes.txt"` — est à l’intérieur du dossier et il est autorisé.

**Un fichier choisi par l’utilisateur est déjà autorisé.** Quand un chemin est retourné par [OpenFileDialog ou SaveFileDialog](./opensavefiledialog.md), c’est l’utilisateur qui a choisi ce fichier lui-même : aucune autre question n’est posée à son sujet, même s’il se trouve ailleurs sur l’ordinateur. C’est la bonne façon, pour un programme, de travailler sur un fichier hors de son dossier.

**Un refus est une erreur qu’un programme peut intercepter.** C’est `ERROR_PERMISSION`, numéro 46, *You do not have permission to use this statement/function*, et le message indique le chemin. Un programme qui peut raisonnablement essuyer un refus peut placer l’instruction dans un bloc [Try / Catch](./try.md) et continuer.

### Bases de données

[DbOpen](./dbopen.md) est vérifiée, mais cela ne couvre que le premier fichier. SQLite peut ouvrir d’autres fichiers à partir d’une connexion déjà ouverte : le fichier désigné par `ATTACH DATABASE` ou par `VACUUM INTO` est donc vérifié de la même façon. Attacher une deuxième base de données à côté du programme fonctionne comme avant ; en attacher une ailleurs est refusé.

Deux formes sont refusées d’office plutôt que vérifiées, car on ne peut pas savoir à l’avance ce qu’elles feraient : un nom écrit sous forme d’URI `file:`, qui porte ses propres réglages, et un nom construit par une expression au lieu d’être écrit en toutes lettres. `ATTACH DATABASE ':memory:'` n’a besoin d’aucun fichier et est toujours autorisé.

### Supprimer des dossiers

Il n’existe pas d’instruction `rmdir`. Pour supprimer un dossier, utilisez l’instruction [System](./system.md) pour lancer la commande que fournit votre système d’exploitation ; elle dépend d’un autre réglage, *Autoriser l’instruction SYSTEM* dans les Préférences, désactivé par défaut. Sous Windows, `rmdir` est intégrée à l’interpréteur de commandes et n’est pas un programme à part : il faut donc la lancer avec `system "cmd /c rmdir mondossier"`.

### Réseau

[NetListen](./netlisten.md) n’accepte que les connexions venant de cet ordinateur, sauf si ce réglage est modifié dans les Préférences. Voir cette page.

### Voir Aussi

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [System](./system.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historique

Introduit après la version 2.2.0.
