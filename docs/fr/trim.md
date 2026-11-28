---
title: "Trim"
sidebar_label: "Trim"
---

## Trim (Fonction)

### Format

**trim** ( [expression_chaîne](./stringexpressions.md) )\
retourne une [expression_chaîne](./stringexpressions.md)

### Description

La fonction **Trim** supprime tous les caractères d’espacement au début et à la fin d’une chaîne.\
[RTrim](./rtrim.md) ne supprime que ceux de la fin (à droite) et [LTrim](./ltrim.md) que ceux du début (à gauche) de la chaîne.

### Remarques

Les caractères d’espacement sont les caractères ASCII chr(9) - tabulation horizontale, chr(10) - saut de ligne, chr(11) - tabulation verticale, chr(12) - saut de page, chr(13) - retour chariot, ’ ’ - espace, ainsi que de nombreux autres caractères Unicode, par exemple chr(0xA0) - espace insécable, chr(0x2009) - espace fine, etc.

### Voir Aussi

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Historique

|            |                         |
|------------|-------------------------|
| 1.99.99.20 | Nouveau dans la version |
