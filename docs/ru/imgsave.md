---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave

### Формат

**imgsave** [имя_файла](./stringexpressions.md)\
**imgsave** ( [имя_файла](./stringexpressions.md) )\
**imgsave** [имя_файла](./stringexpressions.md), [тип_изображения](./stringexpressions.md)\
**imgsave** ( [имя_файла](./stringexpressions.md), [тип_изображения](./stringexpressions.md) )

### Описание

Сохраняет текущее окно вывода графики в файл изображения.\
По умолчанию изображение сохраняется в формате Portable Networks Graphics (PNG). При желании можно указать тип изображения “BMP”, “JPG”, “JPEG” или “PNG”.

| Возвращаемые значения |       |
|---------------|-------|
| Константа     | Значение |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

Иногда изображение сохраняется с «чёрной» заливкой там, где на экране ничего не было нарисовано. Причина в том, что оператор [CLG](./clg.md) задаёт фону цвет “clear” (прозрачный). При сохранении прозрачность превращается в чёрный цвет. Замените свой оператор CLG на следующий:

    clg white

### Пример

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### Разрешения

Записываемый файл проверяется. Сохранение в собственную папку программы или ниже происходит без вопросов; для сохранения в другое место компьютера у пользователя запрашивается разрешение, и при отказе оператор завершается ошибкой `ERROR_PERMISSION`. См. [Разрешения для файлов и папок](./filepermissions.md).

### См. также

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### История

|            |                       |
|------------|-----------------------|
| 0.9.6.45   | Новое в этой версии |
| 1.99.99.58 | Добавлены именованные константы |
