---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (Оператор)

### Формат

**offerror**

### Описание

Убирает последний обработчик ошибок, заданный оператором [OnError](./onerror.md). Обработчики хранятся в стеке: если ранее заданный обработчик ещё действует, он снова становится активным. Если убраны все обработчики, восстанавливается поведение по умолчанию, и ошибка останавливает программу.

### Пример

См. примеры использования на страницах [OnError](./onerror.md) и [ThrowError](./throwerror.md).

### См. также

[Коды ошибок](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### История

|        |                |
|--------|----------------|
| 0.9.6z | Новое в этой версии |
