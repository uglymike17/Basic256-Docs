---
title: "Fastgraphics"
sidebar_label: "Fastgraphics"
---

## FastGraphics (Оператор)

### Формат

fastgraphics

### Описание

Включает режим быстрой графики до остановки программы. В этом режиме изображение в окне графики не обновляется, пока не будет выполнена команда REFRESH. Так можно значительно ускорить сложную анимацию и избавиться от мерцания.

### Примечание

При создании анимации рекомендуется выполнять все команды рисования в подпрограммах и использовать одну команду REFRESH после того, как весь кадр нарисован.

### См. также

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [FrameRate](./framerate.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Refresh](./refresh.md)
