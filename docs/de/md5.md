---
title: "Md5"
sidebar_label: "Md5"
---

## MD5 (Funktion)

### Format

**md5** ( [Zeichenketten_Ausdruck](./stringexpressions.md) )

gibt [Zeichenketten_Ausdruck](./stringexpressions.md) zurück

### Beschreibung

Gibt eine hexadezimale Zeichenkette mit dem MD5-Hashwert des Arguments [Zeichenketten_Ausdruck](./stringexpressions.md) zurück. Diese Funktion beruht auf dem MD5 Message-Digest Algorithm von RSA Data Security, Inc.

### Beispiel

    print MD5("Something")
    print MD5("something")

zeigt

    73f9977556584a369800e775b48f3dbe
    437b930db84b8079c2dd804a71936b5f

### Siehe auch

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.6.37 | Neu in dieser Version |
