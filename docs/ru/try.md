---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (Оператор)

### Формат

**try**\
(tab)[оператор(ы)](./programsyntax.md)\
**catch**\
(tab)[оператор(ы)](./programsyntax.md)\
**end try**

### Описание

Выполняет [оператор(ы)](./programsyntax.md) внутри try. Если происходит ошибка выполнения или предупреждение, остаток части try пропускается, и программа переходит к коду в catch. Если ничего не случилось, часть catch пропускается. В любом случае программа продолжается после **end try**, который можно также писать **endtry**.

- Ошибки, произошедшие внутри [подпрограммы](./subroutine.md) или [функции](./function.md), вызванной из try, тоже перехватываются.
- Try можно вложить в другой try. Ошибка в части catch внутреннего уходит во внешний catch.
- Try имеет приоритет над ловушкой [OnError](./onerror.md): ошибка внутри try уходит в его catch.

В части catch [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) и [LastErrorMessage](./lasterrormessage.md) сообщают, какая это была ошибка.

### Пример

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t

выведет

    9/-1= -9.0
    division by zero
    9/1= 9.0

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|         |                |
|---------|----------------|
| 1.0.0.2 | Новое в этой версии |
