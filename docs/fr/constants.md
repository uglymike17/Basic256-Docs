---
title: "Constantes"
sidebar_label: "Constantes"
---

## Constantes

## Constantes numériques

Les constantes numériques sont des suites de chiffres, éventuellement précédées d’un signe moins pour les nombres négatifs, et éventuellement suivies d’un point décimal et d’autres chiffres pour les nombres décimaux. Les nombres sont de deux types : 1) les entiers et 2) les nombres décimaux.

Quelques exemples :

| Nombres entiers |
|-----------------|
| 10              |
| -2345           |
| 0               |

Les entiers positifs peuvent aussi s’écrire en binaire (base 2), en octal (base 8) et en hexadécimal (base 16). Faites précéder les valeurs binaires de 0b (0b1110 = 14), les valeurs octales de 0o (0o177 = 127) et les valeurs hexadécimales de 0x (0xff = 255).

| Nombres décimaux |
|------------------|
| -234.567         |
| 56.87            |
| 0.0123           |
| PI               |

Les très grands et très petits nombres peuvent aussi s’écrire en notation scientifique E (ajoutée dans la version 0.9.9.46). <https://fr.wikipedia.org/wiki/Notation_scientifique>

| Notation scientifique E |                |
|-------------------------|----------------|
| Notation E              | Nombre décimal |
| 2e0                     | 2              |
| 3e2                     | 300            |
| 1.234e10                | 12340000000    |
| -5.3e4                  | -53000         |
| 2e-1                    | 0.2            |
| 5.12e-9                 | 0.00000000512  |

## Constantes chaînes

Les constantes chaînes sont des suites de zéro caractère ou plus, encadrées par des guillemets doubles (“) ou des apostrophes (’).

### Exemples

|                   |
|-------------------|
| ‘I said “Hello.”’ |
| “Tuesday Rocks”   |
| ‘123’             |
| “C’est à Smith”   |

## Constantes booléennes

Les valeurs booléennes représentent les deux valeurs vrai et faux. Les constantes prédéfinies *true* et *false* représentent respectivement les valeurs 1 et 0. Dans un test, tout nombre différent de zéro est vrai, et une chaîne est vraie dès qu’elle n’est pas vide.

### Exemples

| Valeurs vraies  | Valeurs fausses  |
|-----------------|------------------|
| TRUE            | FALSE            |
| 1               | 0                |
| -56             | 0.0              |
| 9.9             | “” (chaîne vide) |
| “quelque chose” |                  |

#### Constantes de couleur et valeurs RVB

Ces valeurs sont utilisées par l’instruction [Color](./color.md), peuvent être créées avec [RGB](./rgb.md) et sont retournées par les fonctions [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md) et [pixel](./pixel.md). Voir aussi [Constantes de couleur](./colorconstants.md), qui donne aussi les valeurs TSV.

| Constante de couleur (nom) | Valeurs ARVB       | Entier     |                                                           |
|----------------------------|--------------------|------------|-----------------------------------------------------------|
| BLACK                      | 255, 0, 0, 0       | 4278190080 | ![Black](@site/static/img/wiki/color_black.png)           |
| WHITE                      | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png)           |
| RED                        | 255, 255, 0, 0     | 4294901760 | ![red](@site/static/img/wiki/color_red.png)               |
| DARKRED                    | 255, 128, 0, 0     | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png)       |
| GREEN                      | 255, 0, 255, 0     | 4278255360 | ![green](@site/static/img/wiki/color_green.png)           |
| DARKGREEN                  | 255, 0, 128, 0     | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png)   |
| BLUE                       | 255, 0, 0, 255     | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png)             |
| DARKBLUE                   | 255, 0, 0, 128     | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png)     |
| CYAN                       | 255, 0, 255, 255   | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png)             |
| DARKCYAN                   | 255, 0, 128, 128   | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png)     |
| PURPLE                     | 255, 255, 0, 255   | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png)         |
| DARKPURPLE                 | 255, 128, 0, 128   | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW                     | 255, 255, 255, 0   | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png)         |
| DARKYELLOW                 | 255, 128, 128 ,0   | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE                     | 255, 255, 102, 0   | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png)         |
| DARKORANGE                 | 255, 176, 61 ,0    | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY                | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png)             |
| DARKGREY / DARKGRAY        | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png)     |
| CLEAR                      | 0, 0, 0, 0         | 0          |                                                           |

#### Types des variables et des expressions

Ces constantes représentent les valeurs numériques retournées par la fonction [TypeOf](./typeof.md).

| Valeurs retournées |        |                          |
|--------------------|--------|--------------------------|
| Constante          | Valeur | Type                     |
| TYPE_UNASSIGNED    | 0      | Variable non affectée    |
| TYPE_INT           | 1      | Entier                   |
| TYPE_FLOAT         | 2      | Nombre décimal           |
| TYPE_STRING        | 3      | Chaîne                   |
| TYPE_ARRAY         | 4      | Variable tableau         |
| TYPE_REF           | 5      | Référence de variable    |
| TYPE_MAP           | 6      | Map (tableau associatif) |

#### Codes d’erreur et constantes

Voici la liste des numéros d’erreur d’exécution retournés par la fonction [LastError](./lasterror.md) et des messages d’erreur retournés par la fonction [LastErrorMessage](./lasterrormessage.md). Les messages restent en anglais, car BASIC-256 les affiche en anglais. Voir aussi [Codes d’erreur](./errorcodes.md).

##### Erreurs non interceptables

|           |                         |                                                                          |
|-----------|-------------------------|--------------------------------------------------------------------------|
| Erreur n° |                         | Description de l’erreur                                                  |
| -1        | ERROR_NOSUCHLABEL       | No such label %VARNAME%                                                  |
| -2        | ERROR_NEXTNOFOR         | Next without FOR                                                         |
| -3        | ERROR_NOTARRAY          | Variable %VARNAME% is not an array                                       |
| -5        | ERROR_ARGUMENTCOUNT     | Number of arguments passed does not match FUNCTION/SUBROUTINE definition |
| -6        | ERROR_MAXRECURSE        | Maximum levels of recursion exceeded                                     |
| -7        | ERROR_STACKUNDERFLOW    | Stack Underflow Error                                                    |
| -8        | ERROR_BADCALLFUNCTION   | Function was not called correctly                                        |
| -9        | ERROR_BADCALLSUBROUTINE | Subroutine was not called correctly                                      |

##### Erreurs interceptables

|           |                         |                                                                            |
|-----------|-------------------------|----------------------------------------------------------------------------|
| Erreur n° |                         | Description de l’erreur                                                    |
| 5         | ERROR_FILENUMBER        | Invalid File Number                                                        |
| 6         | ERROR_FILEOPEN          | Unable to open file                                                        |
| 7         | ERROR_FILENOTOPEN       | File not open                                                              |
| 8         | ERROR_FILEWRITE         | Unable to write to file                                                    |
| 9         | ERROR_FILERESET         | Unable to reset file                                                       |
| 10        | ERROR_ARRAYSIZELARGE    | Array %VARNAME% dimension too large                                        |
| 11        | ERROR_ARRAYSIZESMALL    | Array %VARNAME% dimension too small                                        |
| 13        | ERROR_VARNOTASSIGNED    | Variable %VARNAME% has not been assigned a value                           |
| 14        | ERROR_ARRAYNITEMS       | Array %VARNAME% rows must have the same number of items                    |
| 15        | ERROR_ARRAYINDEX        | Array %VARNAME% index out of bounds                                        |
| 17        | ERROR_STRSTART          | Starting position less than zero                                           |
| 20        | ERROR_RGB               | RGB Color values must be in the range of 0 to 255                          |
| 21        | ERROR_PUTBITFORMAT      | String input to putbit incorrect                                           |
| 23        | ERROR_POLYPOINTS        | Not enough points in array for poly()/stamp()                              |
| 24        | ERROR_IMAGEFILE         | Unable to load image file                                                  |
| 25        | ERROR_SPRITENUMBER      | Sprite number out of range                                                 |
| 26        | ERROR_SPRITENA          | Sprite has not been assigned                                               |
| 27        | ERROR_SPRITESLICE       | Unable to slice image                                                      |
| 28        | ERROR_FOLDER            | Invalid directory name                                                     |
| 29        | ERROR_INFINITY          | Operation returned infinity                                                |
| 30        | ERROR_DBOPEN            | Unable to open SQLITE database                                             |
| 31        | ERROR_DBQUERY           | Database query error (message follows)                                     |
| 32        | ERROR_DBNOTOPEN         | Database must be opened first                                              |
| 33        | ERROR_DBCOLNO           | Column number out of range or column name not in data set                  |
| 34        | ERROR_DBNOTSET          | Record set must be opened first                                            |
| 35        | ERROR_TYPECONV          | Unable to convert string to number                                         |
| 36        | ERROR_NETSOCK           | Error opening network socket                                               |
| 37        | ERROR_NETHOST           | Error finding network host                                                 |
| 38        | ERROR_NETCONN           | Unable to connect to network host                                          |
| 39        | ERROR_NETREAD           | Unable to read from network connection                                     |
| 40        | ERROR_NETNONE           | Network connection has not been opened                                     |
| 41        | ERROR_NETWRITE          | Unable to write to network connection                                      |
| 42        | ERROR_NETSOCKOPT        | Unable to set network socket options                                       |
| 43        | ERROR_NETBIND           | Unable to bind network socket                                              |
| 44        | ERROR_NETACCEPT         | Unable to accept network connection                                        |
| 45        | ERROR_NETSOCKNUMBER     | Invalid Socket Number                                                      |
| 46        | ERROR_PERMISSION        | You do not have permission to use this statement/function                  |
| 47        | ERROR_IMAGESAVETYPE     | Invalid image save type                                                    |
| 50        | ERROR_DIVZERO           | Division by zero                                                           |
| 51        | ERROR_BYREF             | Function/Subroutine expecting variable reference in call                   |
| 53        | ERROR_FREEFILE          | There are no free file numbers to allocate                                 |
| 54        | ERROR_FREENET           | There are no free network connections to allocate                          |
| 55        | ERROR_FREEDB            | There are no free database connections to allocate                         |
| 56        | ERROR_DBCONNNUMBER      | Invalid Database Connection Number                                         |
| 57        | ERROR_FREEDBSET         | There are no free data sets to allocate for that database connection       |
| 58        | ERROR_DBSETNUMBER       | Invalid data set number                                                    |
| 59        | ERROR_DBNOTSETROW       | You must advance the data set using DBROW before you can read data from it |
| 60        | ERROR_PENWIDTH          | Drawing pen width must be a non-negative number                            |
| 62        | ERROR_ARRAYINDEXMISSING | Array variable %VARNAME% has no value without an index                     |
| 63        | ERROR_IMAGESCALE        | Image scale must be greater than or equal to zero                          |
| 64        | ERROR_FONTSIZE          | Font size, in points, must be greater than or equal to zero                |
| 65        | ERROR_FONTWEIGHT        | Font weight must be greater than or equal to zero                          |
| 66        | ERROR_RADIXSTRING       | Unable to convert radix string back to a decimal number                    |
| 67        | ERROR_RADIX             | Radix conversion base muse be between 2 and 36                             |
| 68        | ERROR_LOGRANGE          | Unable to calculate the logarithm or root of a negative number             |
| 69        | ERROR_STRINGMAXLEN      | String exceeds maximum length of 16,777,216 characters                     |
| 71        | ERROR_PRINTERNOTON      | Printer is not on                                                          |
| 72        | ERROR_PRINTERNOTOFF     | Printing is already on                                                     |
| 73        | ERROR_PRINTEROPEN       | Unable to open printer                                                     |
| 74        | ERROR_WAVFILEFORMAT     | Media file does not exist or in an unsupported format                      |
| 75        | ERROR_WAVNOTOPEN        | Media file not open                                                        |
| 76        | ERROR_WAVNOTSEEKABLE    |                                                                            |
| 77        | ERROR_WAVNODURATION     |                                                                            |
| 78        | ERROR_FILEOPERATION     | Can not perform that operation on a Serial Port                            |
| 79        | ERROR_SERIALPARAMETER   | Invalid serial port parameter                                              |
| 80        | ERROR_LONGRANGE         | Number exceeds long integer range ()                                       |
| 81        | ERROR_INTEGERRANGE      | Number exceeds integer range ()                                            |
| 65535     | ERROR_NOTIMPLEMENTED    | “Feature not implemented in this environment.”                             |

##### Avertissements

|                            |                        |                                                  |
|----------------------------|------------------------|--------------------------------------------------|
| Erreur n°                  |                        | Description de l’erreur                          |
| 65536+ERROR_TYPECONV       | WARNING_TYPECONV       | Unable to convert string to number, zero used    |
| 65536+ERROR_WAVNOTSEEKABLE | WARNING_WAVNOTSEEKABLE | Media file is not seekable                       |
| 65536+ERROR_WAVNODURATION  | WARNING_WAVNODURATION  | Duration is not available for media file         |
| 65536+ERROR_VARNOTASSIGNED | WARNING_VARNOTASSIGNED | Variable %VARNAME% has not been assigned a value |
| 65536+ERROR_LONGRANGE      | WARNING_LONGRANGE      | Number exceeds long integer range ()             |
| 65536+ERROR_INTEGERRANGE   | WARNING_INTEGERRANGE   | Number exceeds integer range ()                  |

#### Constantes des boutons de la souris

Ces constantes représentent les valeurs numériques retournées par les fonctions [Clickb](./clickb.md) et [Mouseb](./mouseb.md). Si l’utilisateur a appuyé sur plusieurs boutons, les valeurs retournées sont additionnées.

| Valeurs retournées      |        |
|-------------------------|--------|
| Constante               | Valeur |
| MOUSEBUTTON_NONE        | 0      |
| MOUSEBUTTON_LEFT        | 1      |
| MOUSEBUTTON_RIGHT       | 2      |
| MOUSEBUTTON_CENTER      | 4      |
| MOUSEBUTTON_DOUBLECLICK | 32     |

#### Constantes de type d’image

Ces constantes indiquent à l’instruction [ImgSave](./imgsave.md) dans quel format enregistrer la fenêtre graphique.

| Valeurs retournées |        |
|--------------------|--------|
| Constante          | Valeur |
| IMAGETYPE_BMP      | “BMP”  |
| IMAGETYPE_JPG      | “JPG”  |
| IMAGETYPE_PNG      | “PNG”  |

#### Constantes de type de système

Ces constantes représentent les valeurs numériques retournées par la fonction [OsType](./ostype.md).

| Valeurs retournées |        |
|--------------------|--------|
| Constante          | Valeur |
| OSTYPE_WINDOWS     | 0      |
| OSTYPE_LINUX       | 1      |
| OSTYPE_MACINTOSH   | 2      |
| OSTYPE_ANDROID     | 3      |

#### Constantes de GetSlice

Ces constantes indiquent l’action de l’instruction [GetSlice](./getslice.md).

| Couches graphiques |        |
|--------------------|--------|
| Constante          | Valeur |
| SLICE_ALL          | 0      |
| SLICE_PAINT        | 1      |
| SLICE_SPRITE       | 2      |

#### Pages séparées

- [Constantes numériques](./numericconstants.md)
- [Constantes chaînes](./stringconstants.md)
- [Constantes booléennes](./booleanconstants.md)
- [Constantes de couleur](./colorconstants.md)
- [Constantes des codes d’erreur](./errorcodesconstants.md)
- [Types des variables et des expressions](./typeofconstants.md)
- [Constantes des boutons de la souris](./mousebuttonconstants.md)
- [Constantes de type d’image](./imagetypeconstants.md)
- [Constantes de type de système](./ostypeconstants.md)
- [Constantes de GetSlice](./sliceconstants.md)
