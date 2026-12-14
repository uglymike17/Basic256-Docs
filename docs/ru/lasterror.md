---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (Функция)

### Формат

**lasterror**\
**lasterror** ( )

возвращает [целое_выражение](./integerexpressions.md)

### Описание

Возвращает номер последней ошибки выполнения или последнего предупреждения, перехваченных с помощью [Try / Catch / EndTry](./try.md) или [OnError](./onerror.md). Это значение сохраняется до следующей ошибки, в том числе после окончания catch или обработчика. До первой ошибки функция возвращает 0.

У предупреждений номера от 65536. Номера перечислены на странице [Коды ошибок](./errorcodes.md), и у большинства есть константа, так что программа может проверить, например, `lasterror = error_divzero`.

### Пример

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

выведет

    0
    caught
    50 on line 3: Division by zero

Другие примеры использования см. на страницах [OnError](./onerror.md) и [ThrowError](./throwerror.md).

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|        |                |
|--------|----------------|
| 0.9.6z | Новое в этой версии |
