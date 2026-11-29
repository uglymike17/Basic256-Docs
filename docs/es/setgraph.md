---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Instrucción)

### Formato

**setgraph** [identificador_interno_de_imagen](./stringexpressions.md)\
**setgraph** ( [identificador_interno_de_imagen](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Descripción

Redirige toda la salida gráfica a una imagen en memoria, o la devuelve a la ventana de gráficos.

Con un identificador devuelto por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) o [ImageCopy](./imagecopy.md), todas las instrucciones de dibujo que siguen —[Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md), etc.— pintan sobre esa imagen en lugar de sobre la pantalla.

Sin argumento, o con una cadena vacía, el dibujo vuelve a la ventana de gráficos.

Mientras el dibujo está redirigido a una imagen:

- [GraphWidth](./graphwidth.md) y [GraphHeight](./graphheight.md) devuelven el tamaño de la imagen, no el de la ventana de gráficos.
- [Clg](./clg.md) borra la imagen.
- [Pixel](./pixel.md) lee de la imagen, e [ImgSave](./imgsave.md) guarda la imagen.
- [GetSlice](./getslice.md) y [SpriteDim](./spritedim.md) toman sus píxeles de la imagen.
- [Refresh](./refresh.md) y [FastGraphics](./fastgraphics.md) no tienen efecto, porque no se dibuja nada en la pantalla.

Hacer [Unload](./unload.md) de la imagen en la que se está dibujando devuelve automáticamente el dibujo a la ventana de gráficos.

### Errores

Si el valor es un identificador de imagen pero no hay ninguna imagen cargada con él, se provoca ERROR_IMAGERESOURCE y el dibujo vuelve a la ventana de gráficos. Si el valor no es en absoluto un identificador de imagen, se provoca ERROR_INVALIDRESOURCE y el destino de dibujo actual no cambia. Consulta [Códigos de error](./errorcodes.md).

### Ejemplo

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # copiar en memoria la esquina superior izquierda de la ventana
    i = imagecopy(0,0,100,100)

    # dibujar en la copia, no en la pantalla
    setgraph i
    color red
    rect 0,0,20,20

    # devolver el dibujo a la pantalla
    setgraph
    color green
    rect 0,150,150,150

    # poner la copia modificada sobre el cuadrado verde
    imagedraw i, 0, 150
    refresh
    unload i

### Véase también

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Disponibilidad

Existía en BASIC-256 2.0 junto con las instrucciones Image\*, pero no estaba documentada. Se describe aquí a partir del código fuente del [proyecto de continuación de BASIC-256 v2.1](https://github.com/uglymike17/basic256).
