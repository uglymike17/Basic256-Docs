---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (Оператор)

### Формат

**setsetting** [имя_программы](./stringexpressions.md), [имя_ключа_настройки](./stringexpressions.md), [строковое_выражение](./stringexpressions.md)\
**setsetting** ( [имя_программы](./stringexpressions.md), [имя_ключа_настройки](./stringexpressions.md), [строковое_выражение](./stringexpressions.md) )

### Описание

Сохраняет [строковое_выражение](./stringexpressions.md) в системном реестре (или в другом постоянном хранилище). [имя_программы](./stringexpressions.md) и [имя_ключа_настройки](./stringexpressions.md) служат для группировки настроек и для того, чтобы настройки находились, когда они нужны, и не изменялись случайно другой программой.

Сохранённое значение доступно другим программам BASIC-256 и должно оставаться доступным в течение долгого времени.

Этот оператор может быть отключён из соображений безопасности системы. Его доступность настраивается в среде разработки в меню Правка\>Настройки.

### Пример

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

выведет

    value of setting

### См. также

[GetSetting](./getsetting.md)

### История

|          |                |
|----------|----------------|
| 0.9.6.38 | Новое в этой версии |
