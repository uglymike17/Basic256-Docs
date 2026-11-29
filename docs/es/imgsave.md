---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave

### Formato

**imgsave** [nombre_de_archivo](./stringexpressions.md)\
**imgsave** ( [nombre_de_archivo](./stringexpressions.md) )\
**imgsave** [nombre_de_archivo](./stringexpressions.md), [tipo_de_imagen](./stringexpressions.md)\
**imgsave** ( [nombre_de_archivo](./stringexpressions.md), [tipo_de_imagen](./stringexpressions.md) )

### Descripción

Guarda la ventana de gráficos actual en un archivo de imagen.\
Por defecto la imagen se guarda como archivo PNG (Portable Network Graphics). Si quieres, puedes indicar el tipo de imagen como “BMP”, “JPG”, “JPEG” o “PNG”.

| Valores devueltos |       |
|-------------------|-------|
| Constante         | Valor |
| IMAGETYPE_BMP     | “BMP” |
| IMAGETYPE_JPG     | “JPG” |
| IMAGETYPE_PNG     | “PNG” |

A veces las imágenes se guardan con un relleno “negro” donde no se había dibujado nada en la pantalla. Se debe a que la instrucción [CLG](./clg.md) pone el fondo del color “clear” (transparente). Al guardar la imagen, la transparencia se convierte en negro. Cambia tu instrucción CLG por esta:

    clg white

### Ejemplo

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### Permisos

Se comprueba el archivo que se escribe. Guardar en la carpeta del propio programa, o
por debajo de ella, se hace sin preguntar; guardar en otro lugar del ordenador pide
permiso al usuario, y la instrucción falla con `ERROR_PERMISSION` si se deniega.
Consulta [Permisos de archivos y carpetas](./filepermissions.md).

### Véase también

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### Historial

|            |                                        |
|------------|----------------------------------------|
| 0.9.6.45   | Nuevo en esta versión                  |
| 1.99.99.58 | Se añadieron las constantes con nombre |
