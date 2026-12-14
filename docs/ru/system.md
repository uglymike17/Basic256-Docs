---
title: "System"
sidebar_label: "System"
---

## System (Оператор)

### Формат

**system** [выражение](./expressions.md)\
**system** ( [выражение](./expressions.md) )

### Описание

Запускает команду или другую программу и ждёт её завершения. ВНИМАНИЕ: это может быть очень опасный оператор. Используйте его, только если понимаете, что делаете.

Программа, названная в строке первой, запускается напрямую, а остальная часть строки передаётся ей как аргументы. Окно терминала не открывается, командная оболочка не используется, а всё, что выводит команда, отбрасывается. Командам, встроенным в оболочку, а не являющимся отдельными программами, — **dir**, **copy** и **del** в Windows — нужно явно указать оболочку: system "cmd /c dir > files.txt" записывает список файлов в files.txt, а system "dir" молча ничего не делает.

Оператор выключен, пока его не разрешит параметр Настройки/Дополнительно/«Разрешить оператор SYSTEM». При значении **Не разрешать** (по умолчанию) он останавливает программу с ошибкой "You do not have permission to use this statement/function." При значении **Спрашивать подтверждение у пользователя** BASIC256 показывает команду и сначала спрашивает; программу, запущенную с --silent, спросить нельзя, и ей отказывается. **Разрешать** выполняет любую команду без вопросов.

### Пример

    system "notepad"
    print "Notepad has been closed."

В Windows открывает Блокнот и выводит сообщение, когда Блокнот снова закрыт.

### См. также

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### История

|        |                |
|--------|----------------|
| 0.9.5h | Новое в этой версии |
