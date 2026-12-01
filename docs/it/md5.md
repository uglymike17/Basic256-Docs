---
title: "Md5"
sidebar_label: "Md5"
---

## MD5 (Funzione)

### Formato

**md5** ( [espressione_stringa](./stringexpressions.md) )

restituisce [espressione_stringa](./stringexpressions.md)

### Descrizione

Restituisce una stringa esadecimale con l'impronta (digest) MD5 dell'argomento [espressione_stringa](./stringexpressions.md). Questa funzione è derivata dall'algoritmo RSA Data Security, Inc. MD5 Message-Digest Algorithm.

### Esempio

    print MD5("Something")
    print MD5("something")

visualizzerà

    73f9977556584a369800e775b48f3dbe
    437b930db84b8079c2dd804a71936b5f

### Vedi anche

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.6.37 | Nuovo in questa versione |
