---
title: "Md5"
sidebar_label: "Md5"
---

## MD5 (Функция)

### Формат

**md5** ( [строковое_выражение](./stringexpressions.md) )

возвращает [строковое_выражение](./stringexpressions.md)

### Описание

Возвращает шестнадцатеричную строку с дайджестом MD5 аргумента [строковое_выражение](./stringexpressions.md). Функция основана на алгоритме MD5 Message-Digest компании RSA Data Security, Inc.

### Пример

    print MD5("Something")
    print MD5("something")

выведет

    73f9977556584a369800e775b48f3dbe
    437b930db84b8079c2dd804a71936b5f

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.37 | Новое в этой версии |
