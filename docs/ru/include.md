---
title: "Include"
sidebar_label: "Include"
---

## Include (Оператор)

### Формат

**include** ["имя_файла"](./stringconstants.md)

### Описание

Подключает к программе внешний файл с исходным кодом во время компиляции (когда нажата кнопка запуска). Аргументом оператора Include должна быть строковая константа.

### Пример

##### сохранено как smilerandom.kbs

    include "smilesubroutine.kbs"
    clg
    while true
       call drawsmile(300*rand, 300*rand, 50*rand+5)
    end while
    end

##### сохранено как smilesubroutine.kbs

    subroutine drawsmile(x,y,r)
       # нарисовать улыбку с центром в x,y и радиусом r
       # положение и размеры всего задаются долями радиуса
       color black, yellow
       penwidth 1
       circle x, y, r
       color black
       circle x, y+.2*r, .5*r
       color yellow
       circle x, y, .5*r
       color black
       eye = int(.1*r)
       if eye=0 then eye = 1
       circle x-.35*r, y-.3*r, eye
       circle x+.35*r, y-.3*r, eye
    end subroutine

### См. также

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### История

|          |                |
|----------|----------------|
| 0.9.9.69 | Новое в этой версии |
