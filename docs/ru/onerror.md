---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (Оператор)

### Формат

**onerror** [метка](./labelprogramsyntax.md)\
**onerror** *имя_подпрограммы* **( )**

### Описание

Устанавливает обработчик ошибок. С этого момента при ошибке выполнения или предупреждении BASIC-256 запускает обработчик вместо того, чтобы остановить программу.

- **onerror** *метка* выполняет код с [метки](./labelprogramsyntax.md), как [Gosub](./gosubreturn.md). Этот код должен заканчиваться [Return](./gosubreturn.md).
- **onerror** *имя_подпрограммы*() вызывает [подпрограмму](./subroutine.md). Скобки обязательны: без них имя воспринимается как метка. У подпрограммы не должно быть параметров.

Когда обработчик закончит работу, программа продолжает выполнение в операторе, где произошла ошибка. Неудавшаяся операция даёт пустое значение: 0 в вычислении, пустую строку в строке. Внутри обработчика [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) и [LastErrorExtra](./lasterrorextra.md) сообщают, что пошло не так.

Обработчики ошибок хранятся в стеке, так что активен последний заданный обработчик, который не убран оператором [OffError](./offerror.md). Ошибка внутри [Try / Catch / End Try](./try.md) попадает в его catch, а не в обработчик.

Если ошибку вызывает сам обработчик, он снова вызывается для этой ошибки, и снова: программа сама не остановится. Делайте обработчик простым.

### Пример

    # перехват ошибок с меткой
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # выключить перехват и остановиться на следующей ошибке (по умолчанию)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

выведет

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

То же с подпрограммой:

    # перехват ошибок с подпрограммой
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

выведет

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

Ещё один пример использования см. на странице [ThrowError](./throwerror.md).

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|        |                |
|--------|----------------|
| 0.9.6z | Новое в этой версии |
