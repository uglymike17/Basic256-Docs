---
title: "Constantes"
sidebar_label: "Constantes"
---

## Constantes

## Constantes numéricas

Las constantes numéricas son cifras, precedidas opcionalmente de un signo menos para indicar números negativos, y opcionalmente de un punto decimal seguido de más cifras para indicar valores de coma flotante. Hay dos tipos de números: 1) enteros y 2) números decimales.

Algunos ejemplos:

| Números enteros |
|-----------------|
| 10              |
| -2345           |
| 0               |

Los valores enteros positivos también pueden escribirse en binario (base 2), octal (base 8) y hexadecimal (base 16). Los valores binarios van precedidos de 0b (0b1110 = 14), los octales de 0o (0o177 = 127) y los hexadecimales de 0x (0xff = 255).

| Números decimales |
|-------------------|
| -234.567          |
| 56.87             |
| 0.0123            |
| PI                |

Los números muy grandes y muy pequeños también pueden escribirse en notación científica E (añadida en la versión 0.9.9.46). <https://es.wikipedia.org/wiki/Notación_científica>

| Notación científica E |                |
|-----------------------|----------------|
| Notación E            | Número decimal |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |
## Constantes de cadena

Las constantes de cadena son cero o más caracteres encerrados entre comillas dobles (“) o comillas simples (’).

### Ejemplos

|                   |
|-------------------|
| ‘I said “Hello.”’ |
| “Tuesday Rocks”   |
| ‘123’             |
| “it is Smith’s”   |
## Constantes booleanas

Los valores booleanos representan los dos valores verdadero y falso. Existen las constantes predefinidas *true* y *false*, que representan los valores 1 y 0 respectivamente. En una comprobación, cualquier número distinto de cero es verdadero, y una cadena es verdadera salvo que esté vacía.

### Ejemplos

| Valores verdaderos | Valores falsos |
|--------------------|----------------|
| TRUE               | FALSE          |
| 1                  | 0              |
| -56                | 0.0            |
| 9.9                | “” (cadena vacía) |
| “something”        |                |

#### Constantes de color y valores RGB

Estos valores los usa la instrucción [Color](./color.md), pueden crearse con [RGB](./rgb.md) y los devuelven las funciones [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md) y [pixel](./pixel.md).

| Constante de color (nombre) | Valores ARGB | Entero |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

#### Tipos de variables y expresiones

Estas constantes representan los valores numéricos que devuelve la función [TypeOf](./typeof.md).

| Valores devueltos |       |                          |
|-------------------|-------|--------------------------|
| Constante         | Valor | Tipo                     |
| TYPE_UNASSIGNED   | 0     | Variable sin asignar     |
| TYPE_INT          | 1     | Entero                   |
| TYPE_FLOAT        | 2     | Número decimal           |
| TYPE_STRING       | 3     | Cadena                   |
| TYPE_ARRAY        | 4     | Variable array           |
| TYPE_REF          | 5     | Referencia a una variable |
| TYPE_MAP          | 6     | Map                      |

#### Códigos y constantes de error

Esta es la lista de los números de error de ejecución que devuelve la función [LastError](./lasterror.md) y de los mensajes de error que devuelve la función [LastErrorMessage](./lasterrormessage.md). Los mensajes aparecen en inglés, tal como los muestra BASIC-256.

##### Errores que no se pueden capturar

|  |  |  |
|----|----|----|
| Error \# |  | Descripción del error |
| -1 | ERROR_NOSUCHLABEL | No such label %VARNAME% |
| -2 | ERROR_NEXTNOFOR | Next without FOR |
| -3 | ERROR_NOTARRAY | Variable %VARNAME% is not an array |
| -5 | ERROR_ARGUMENTCOUNT | Number of arguments passed does not match FUNCTION/SUBROUTINE definition |
| -6 | ERROR_MAXRECURSE | Maximum levels of recursion exceeded |
| -7 | ERROR_STACKUNDERFLOW | Stack Underflow Error |
| -8 | ERROR_BADCALLFUNCTION | Function was not called correctly |
| -9 | ERROR_BADCALLSUBROUTINE | Subroutine was not called correctly |

##### Errores que se pueden capturar

|  |  |  |
|----|----|----|
| Error \# |  | Descripción del error |
| 5 | ERROR_FILENUMBER | Invalid File Number |
| 6 | ERROR_FILEOPEN | Unable to open file |
| 7 | ERROR_FILENOTOPEN | File not open |
| 8 | ERROR_FILEWRITE | Unable to write to file |
| 9 | ERROR_FILERESET | Unable to reset file |
| 10 | ERROR_ARRAYSIZELARGE | Array %VARNAME% dimension too large |
| 11 | ERROR_ARRAYSIZESMALL | Array %VARNAME% dimension too small |
| 13 | ERROR_VARNOTASSIGNED | Variable %VARNAME% has not been assigned a value |
| 14 | ERROR_ARRAYNITEMS | Array %VARNAME% rows must have the same number of items |
| 15 | ERROR_ARRAYINDEX | Array %VARNAME% index out of bounds |
| 17 | ERROR_STRSTART | Starting position less than zero |
| 20 | ERROR_RGB | RGB Color values must be in the range of 0 to 255 |
| 21 | ERROR_PUTBITFORMAT | String input to putbit incorrect |
| 23 | ERROR_POLYPOINTS | Not enough points in array for poly()/stamp() |
| 24 | ERROR_IMAGEFILE | Unable to load image file |
| 25 | ERROR_SPRITENUMBER | Sprite number out of range |
| 26 | ERROR_SPRITENA | Sprite has not been assigned |
| 27 | ERROR_SPRITESLICE | Unable to slice image |
| 28 | ERROR_FOLDER | Invalid directory name |
| 29 | ERROR_INFINITY | Operation returned infinity |
| 30 | ERROR_DBOPEN | Unable to open SQLITE database |
| 31 | ERROR_DBQUERY | Database query error (message follows) |
| 32 | ERROR_DBNOTOPEN | Database must be opened first |
| 33 | ERROR_DBCOLNO | Column number out of range or column name not in data set |
| 34 | ERROR_DBNOTSET | Record set must be opened first |
| 35 | ERROR_TYPECONV | Unable to convert string to number |
| 36 | ERROR_NETSOCK | Error opening network socket |
| 37 | ERROR_NETHOST | Error finding network host |
| 38 | ERROR_NETCONN | Unable to connect to network host |
| 39 | ERROR_NETREAD | Unable to read from network connection |
| 40 | ERROR_NETNONE | Network connection has not been opened |
| 41 | ERROR_NETWRITE | Unable to write to network connection |
| 42 | ERROR_NETSOCKOPT | Unable to set network socket options |
| 43 | ERROR_NETBIND | Unable to bind network socket |
| 44 | ERROR_NETACCEPT | Unable to accept network connection |
| 45 | ERROR_NETSOCKNUMBER | Invalid Socket Number |
| 46 | ERROR_PERMISSION | You do not have permission to use this statement/function |
| 47 | ERROR_IMAGESAVETYPE | Invalid image save type |
| 50 | ERROR_DIVZERO | Division by zero |
| 51 | ERROR_BYREF | Function/Subroutine expecting variable reference in call |
| 53 | ERROR_FREEFILE | There are no free file numbers to allocate |
| 54 | ERROR_FREENET | There are no free network connections to allocate |
| 55 | ERROR_FREEDB | There are no free database connections to allocate |
| 56 | ERROR_DBCONNNUMBER | Invalid Database Connection Number |
| 57 | ERROR_FREEDBSET | There are no free data sets to allocate for that database connection |
| 58 | ERROR_DBSETNUMBER | Invalid data set number |
| 59 | ERROR_DBNOTSETROW | You must advance the data set using DBROW before you can read data from it |
| 60 | ERROR_PENWIDTH | Drawing pen width must be a non-negative number |
| 62 | ERROR_ARRAYINDEXMISSING | Array variable %VARNAME% has no value without an index |
| 63 | ERROR_IMAGESCALE | Image scale must be greater than or equal to zero |
| 64 | ERROR_FONTSIZE | Font size, in points, must be greater than or equal to zero |
| 65 | ERROR_FONTWEIGHT | Font weight must be greater than or equal to zero |
| 66 | ERROR_RADIXSTRING | Unable to convert radix string back to a decimal number |
| 67 | ERROR_RADIX | Radix conversion base muse be between 2 and 36 |
| 68 | ERROR_LOGRANGE | Unable to calculate the logarithm or root of a negative number |
| 69 | ERROR_STRINGMAXLEN | String exceeds maximum length of 16,777,216 characters |
| 71 | ERROR_PRINTERNOTON | Printer is not on |
| 72 | ERROR_PRINTERNOTOFF | Printing is already on |
| 73 | ERROR_PRINTEROPEN | Unable to open printer |
| 74 | ERROR_WAVFILEFORMAT | Media file does not exist or in an unsupported format |
| 75 | ERROR_WAVNOTOPEN | Media file not open |
| 76 | ERROR_WAVNOTSEEKABLE |  |
| 77 | ERROR_WAVNODURATION |  |
| 78 | ERROR_FILEOPERATION | Can not perform that operation on a Serial Port |
| 79 | ERROR_SERIALPARAMETER | Invalid serial port parameter |
| 80 | ERROR_LONGRANGE | Number exceeds long integer range () |
| 81 | ERROR_INTEGERRANGE | Number exceeds integer range () |
| 65535 | ERROR_NOTIMPLEMENTED | “Feature not implemented in this environment.” |

##### Avisos

|  |  |  |
|----|----|----|
| Error \# |  | Descripción del error |
| 65536+ERROR_TYPECONV | WARNING_TYPECONV | Unable to convert string to number, zero used |
| 65536+ERROR_WAVNOTSEEKABLE | WARNING_WAVNOTSEEKABLE | Media file is not seekable |
| 65536+ERROR_WAVNODURATION | WARNING_WAVNODURATION | Duration is not available for media file |
| 65536+ERROR_VARNOTASSIGNED | WARNING_VARNOTASSIGNED | Variable %VARNAME% has not been assigned a value |
| 65536+ERROR_LONGRANGE | WARNING_LONGRANGE | Number exceeds long integer range () |
| 65536+ERROR_INTEGERRANGE | WARNING_INTEGERRANGE | Number exceeds integer range () |

#### Constantes de los botones del ratón

Estas constantes representan los valores numéricos que devuelven las funciones [Clickb](./clickb.md) y [Mouseb](./mouseb.md). Si el usuario ha pulsado más de un botón, los valores se suman.

| Valores devueltos       |       |
|-------------------------|-------|
| Constante               | Valor |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

#### Constantes de tipo de imagen

Estas constantes sirven para indicar a la instrucción [ImgSave](./imgsave.md) en qué formato debe guardar la ventana de gráficos.

| Valores devueltos |       |
|-------------------|-------|
| Constante         | Valor |
| IMAGETYPE_BMP     | “BMP” |
| IMAGETYPE_JPG     | “JPG” |
| IMAGETYPE_PNG     | “PNG” |

#### Constantes de tipo de sistema operativo

Estas constantes representan los valores numéricos que devuelve la función [OsType](./ostype.md).

| Valores devueltos |       |
|-------------------|-------|
| Constante         | Valor |
| OSTYPE_WINDOWS    | 0     |
| OSTYPE_LINUX      | 1     |
| OSTYPE_MACINTOSH  | 2     |
| OSTYPE_ANDROID    | 3     |

#### Constantes de GetSlice

Estas constantes sirven para indicar qué hace la instrucción [GetSlice](./getslice.md).

| Valores de las capas gráficas |       |
|-------------------------------|-------|
| Constante                     | Valor |
| SLICE_ALL                     | 0     |
| SLICE_PAINT                   | 1     |
| SLICE_SPRITE                  | 2     |

#### Enlaces a las páginas separadas

- [Constantes numéricas](./numericconstants.md)
- [Constantes de cadena](./stringconstants.md)
- [Constantes booleanas](./booleanconstants.md)
- [Constantes de color](./colorconstants.md)
- [Códigos y constantes de error](./errorcodesconstants.md)
- [Tipos de variables y expresiones](./typeofconstants.md)
- [Constantes de los botones del ratón](./mousebuttonconstants.md)
- [Constantes de tipo de imagen](./imagetypeconstants.md)
- [Constantes de tipo de sistema operativo](./ostypeconstants.md)
- [Constantes de GetSlice](./sliceconstants.md)
