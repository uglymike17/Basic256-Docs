---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (Instrucción)

### Formato

**imgload** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [nombre_de_archivo](./stringexpressions.md)\
**imgload** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [nombre_de_archivo](./stringexpressions.md) )\
**imgload** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [nombre_de_archivo](./stringexpressions.md)\
**imgload** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [nombre_de_archivo](./stringexpressions.md) )\
**imgload** [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [nombre_de_archivo](./stringexpressions.md)\
**imgload** ( [posición_x](./numericexpressions.md), [posición_y](./numericexpressions.md), [expresión_escala](./floatexpressions.md), [expresión_giro](./floatexpressions.md), [nombre_de_archivo](./stringexpressions.md) )\

### Descripción

Carga una imagen o fotografía desde un archivo y la pinta en la ventana de gráficos.\
Los parámetros [posición_x](./numericexpressions.md) y [posición_y](./numericexpressions.md) indican la posición en la pantalla del CENTRO de la imagen cargada. Este comportamiento es distinto del de todas las demás instrucciones gráficas. El eje de giro es también ese CENTRO.\
La instrucción Imgload lee la mayoría de los formatos de imagen habituales, entre ellos BMP (mapa de bits de Windows), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) y PNG (Portable Network Graphics).\
Opcionalmente cambia el tamaño de la imagen cargada según la escala indicada (1 = tamaño normal). También puede girar la imagen un ángulo dado alrededor de su centro (en el sentido de las agujas del reloj, en radianes).

Las coordenadas pueden ser números enteros o fracciones. Se miden en píxeles, salvo que se haya establecido una [Window](./window.md); en ese caso se expresan en las unidades que define esa ventana.

La imagen en sí siempre se mide en píxeles. Una ventana sitúa su centro, pero no la hace más grande ni más pequeña, igual que no cambia [PenWidth](./penwidth.md) ni [Font](./font.md). Usa el argumento de escala de arriba para cambiar el tamaño con el que se pinta una imagen.

### Véase también

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### Historial

|        |                                                                |
|--------|----------------------------------------------------------------|
| 0.9.6l | Nuevo en esta versión                                          |
| 2.3    | El centro puede darse en unidades de [Window](./window.md)     |
