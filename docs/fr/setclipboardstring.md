---
title: "SetClipboardString"
sidebar_label: "SetClipboardString"
---

## SetClipboardString (Instruction)

### Format

**SetClipboardString** ( [chaîne](./stringexpressions.md) )

### Description

Copie la chaîne dans le presse-papiers du système.

### Exemple

    password = "kjjhJHK678."
    setclipboardstring password
    print "collez le mot de passe maintenant"
    pause 10
    setclipboardstring ""
    print "presse-papiers vidé"

### Voir Aussi

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### Historique

|         |                |
|---------|----------------|
| 2.0.0.8 | Nouveau dans la version |
