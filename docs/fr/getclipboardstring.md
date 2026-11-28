---
title: "GetClipboardString"
sidebar_label: "GetClipboardString"
---

## GetClipboardString (Fonction)

### Format

**GetClipboardString** ( )

retourne une [chaîne](./stringexpressions.md)

### Description

Retourne la chaîne contenue dans le presse-papiers du système. S’il n’y a pas de chaîne dans le presse-papiers, une chaîne vide "" est retournée.

### Exemple

    a = GetClipboardString()
    print("le presse-papiers contient '"; a; "'")

### Voir Aussi

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Historique

|         |                |
|---------|----------------|
| 2.0.0.8 | Nouveau dans la version |
