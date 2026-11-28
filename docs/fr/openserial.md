---
title: "Openserial"
sidebar_label: "Openserial"
---

## OpenSerial (Instruction)

### Format

**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*\
**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*, *débit_bauds*\
**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*, *débit_bauds*, *bits_données*\
**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*, *débit_bauds*, *bits_données*, *bits_arrêt*\
**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*, *débit_bauds*, *bits_données*, *bits_arrêt*, *parité*\
**openserial** [numéro_fichier](./integerexpressions.md), *nom_port*, *débit_bauds*, *bits_données*, *bits_arrêt*, *parité*, *contrôle_flux*\

### Description

Cette instruction ouvre un port série de votre ordinateur en entrée et en sortie. Elle utilise la même numérotation des fichiers que [open](./open.md) et [openb](./open.md), et la plupart des instructions de gestion des fichiers peuvent servir à recevoir et envoyer des données sur un port série.

#### Débits (bauds)

|                         |            |
|-------------------------|------------|
| 300                     |            |
| 1200                    |            |
| 9600                    | PAR DÉFAUT |
| 19200                   |            |
| 38400                   |            |
| D’autres sont possibles |            |

#### Bits de données

|     |            |
|-----|------------|
| 5   |            |
| 6   |            |
| 7   |            |
| 8   | PAR DÉFAUT |

#### Bits d’arrêt

|     |            |
|-----|------------|
| 1   | PAR DÉFAUT |
| 2   |            |

#### Parité

|     |         |            |
|-----|---------|------------|
| 0   | Aucune  | PAR DÉFAUT |
| 1   | Impaire |            |
| 2   | Paire   |            |
| 3   | Espace  |            |
| 4   | Marque  |            |

#### Contrôle de flux

|     |          |            |
|-----|----------|------------|
| 0   | Aucun    | PAR DÉFAUT |
| 1   | Matériel |            |
| 2   | Logiciel |            |

### Remarque

BASIC256 peut avoir jusqu’à 8 fichiers ouverts en même temps. Les fichiers sont numérotés de 0 à 7. Ouvrir un fichier sous un numéro déjà utilisé par un autre fichier ouvert ferme ce dernier.

### Voir Aussi

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### Historique

|         |                         |
|---------|-------------------------|
| 1.1.4.0 | Nouveau dans la version |
