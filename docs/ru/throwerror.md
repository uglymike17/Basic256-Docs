---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (Оператор)

### Формат

**throwerror** *целое_выражение*\
**throwerror** ( *целое_выражение* )

### Описание

Вызывает ошибку выполнения с заданным номером. Она обрабатывается как любая другая ошибка: её можно перехватить с помощью [Try / Catch / EndTry](./try.md) или ловушки [OnError](./onerror.md), а без них программа останавливается. Если ошибка выброшена внутри [подпрограммы](./subroutine.md) или [функции](./function.md), управление сразу выходит из неё к перехватчику.

Используйте номер, который сам BASIC-256 не использует (см. [Коды ошибок](./errorcodes.md)), например 1000 или больше: тогда [LastErrorMessage](./lasterrormessage.md) возвращает "User thrown error number". Номер, который BASIC-256 уже использует, получает сообщение этой ошибки.

### Пример

    for speed = 50 to 150 step 50
       try
          call setspeed(speed)
       catch
          print "error " + lasterror + ": " + lasterrormessage
       end try
    next speed
    end

    subroutine setspeed(s)
       if s > 100 then throwerror 1001
       print "speed set to " + s
    end subroutine

выведет

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

С ловушкой [OnError](./onerror.md):

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

выведет

    before error
    error 99 happened
    after error

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.75 | Новое в этой версии |
