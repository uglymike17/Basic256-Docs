---
title: "Константы кодов ошибок"
sidebar_label: "Константы кодов ошибок"
---

## Константы кодов ошибок

У каждого номера ошибки и предупреждения есть имя, например ERROR_DIVZERO (50) или WARNING_VARNOTASSIGNED (65549). Большинство этих имён — также константы BASIC-256, так что программа может сравнивать [LastError](./lasterror.md) с именем, а не с числом. Как и все константы, их можно писать строчными буквами.

Полный список номеров, имён и сообщений находится на странице [Коды ошибок](./errorcodes.md). Имена, отмеченные там знаком †, имеют только номер, а не константу.

### Пример

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

выведет

    division by zero
    50
    65549

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|         |                        |
|---------|------------------------|
| 2.0.0.0 | Добавлено в документацию |
