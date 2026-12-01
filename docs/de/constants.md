---
title: "Konstanten"
sidebar_label: "Konstanten"
---

## Konstanten

## Numerische Konstanten

Numerische Konstanten bestehen aus Ziffern, wahlweise mit vorangestelltem Minuszeichen für negative Zahlen und wahlweise mit einem Dezimalpunkt und weiteren Ziffern für Gleitkommawerte. Es gibt zwei Arten von Zahlen: 1) ganze Zahlen und 2) Dezimalzahlen.

Beispiele:

| Ganze Zahlen    |
|-----------------|
| 10              |
| -2345           |
| 0               |

Positive ganze Zahlen können auch binär (Basis 2), oktal (Basis 8) und hexadezimal (Basis 16) geschrieben werden. Binärwerten wird 0b vorangestellt (0b1110 = 14), Oktalwerten 0o (0o177 = 127) und Hexadezimalwerten 0x (0xff = 255).

| Dezimalzahlen   |
|-----------------|
| -234.567        |
| 56.87           |
| 0.0123          |
| PI              |

Sehr große und sehr kleine Zahlen können auch in wissenschaftlicher E-Schreibweise dargestellt werden (hinzugefügt in Version 0.9.9.46). <https://de.wikipedia.org/wiki/Wissenschaftliche_Notation>

| Wissenschaftliche E-Schreibweise |               |
|-----------------------|----------------|
| E-Schreibweise        | Dezimalzahl    |
| 2e0                   | 2              |
| 3e2                   | 300            |
| 1.234e10              | 12340000000    |
| -5.3e4                | -53000         |
| 2e-1                  | 0.2            |
| 5.12e-9               | 0.00000000512  |

## Zeichenkettenkonstanten

Zeichenkettenkonstanten sind null oder mehr Zeichen, eingeschlossen in doppelte Anführungszeichen (") oder einfache Anführungszeichen (').

### Beispiele

|                   |
|-------------------|
| ‘I said “Hello.”’ |
| “Tuesday Rocks”   |
| ‘123’             |
| “it is Smith’s”   |

## Boolesche Konstanten

Boolesche Werte stellen die beiden Werte wahr und falsch dar. Die vordefinierten Konstanten *true* und *false* stehen für die Werte 1 und 0. In einem Test ist jede Zahl ungleich null wahr, und eine Zeichenkette ist wahr, solange sie nicht leer ist.

### Beispiele

| Wahre Werte | Falsche Werte |
|-------------|--------------|
| TRUE        | FALSE        |
| 1           | 0            |
| -56         | 0.0          |
| 9.9         | “” (leere Zeichenkette) |
| “something” |              |

#### Farbkonstanten und RGB-Werte

Diese Werte werden von der Anweisung [Color](./color.md) verwendet, können mit [RGB](./rgb.md) erzeugt werden und werden von den Funktionen [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md) und [pixel](./pixel.md) zurückgegeben.

| Farbkonstante (Name) | ARGB-Werte | Ganzzahl |  |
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

#### Variablen- und Ausdruckstypen

Diese Konstanten stehen für die Zahlenwerte, die die Funktion [TypeOf](./typeof.md) zurückgibt.

| Rückgabewerte   |       |                     |
|-----------------|-------|---------------------|
| Konstante       | Wert  | Typ                 |
| TYPE_UNASSIGNED | 0     | Variable ohne Wert  |
| TYPE_INT        | 1     | Ganze Zahl          |
| TYPE_FLOAT      | 2     | Dezimalzahl         |
| TYPE_STRING     | 3     | Zeichenkette        |
| TYPE_ARRAY      | 4     | Array-Variable      |
| TYPE_REF        | 5     | Variablenreferenz   |
| TYPE_MAP        | 6     | Map                 |

#### Fehlercodes und Konstanten

Dies ist eine Liste der Laufzeitfehlernummern, die die Funktion [LastError](./lasterror.md) zurückgibt, und der Fehlertexte, die die Funktion [LastErrorMessage](./lasterrormessage.md) zurückgibt. Die Fehlertexte stehen hier so, wie BASIC-256 sie anzeigt, also auf Englisch.

##### Nicht abfangbare Fehler

|  |  |  |
|----|----|----|
| Fehler \# |  | Fehlerbeschreibung |
| -1 | ERROR_NOSUCHLABEL | No such label %VARNAME% |
| -2 | ERROR_NEXTNOFOR | Next without FOR |
| -3 | ERROR_NOTARRAY | Variable %VARNAME% is not an array |
| -5 | ERROR_ARGUMENTCOUNT | Number of arguments passed does not match FUNCTION/SUBROUTINE definition |
| -6 | ERROR_MAXRECURSE | Maximum levels of recursion exceeded |
| -7 | ERROR_STACKUNDERFLOW | Stack Underflow Error |
| -8 | ERROR_BADCALLFUNCTION | Function was not called correctly |
| -9 | ERROR_BADCALLSUBROUTINE | Subroutine was not called correctly |

##### Abfangbare Fehler

|  |  |  |
|----|----|----|
| Fehler \# |  | Fehlerbeschreibung |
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

##### Warnungen

|  |  |  |
|----|----|----|
| Fehler \# |  | Fehlerbeschreibung |
| 65536+ERROR_TYPECONV | WARNING_TYPECONV | Unable to convert string to number, zero used |
| 65536+ERROR_WAVNOTSEEKABLE | WARNING_WAVNOTSEEKABLE | Media file is not seekable |
| 65536+ERROR_WAVNODURATION | WARNING_WAVNODURATION | Duration is not available for media file |
| 65536+ERROR_VARNOTASSIGNED | WARNING_VARNOTASSIGNED | Variable %VARNAME% has not been assigned a value |
| 65536+ERROR_LONGRANGE | WARNING_LONGRANGE | Number exceeds long integer range () |
| 65536+ERROR_INTEGERRANGE | WARNING_INTEGERRANGE | Number exceeds integer range () |

#### Maustastenkonstanten

Diese Konstanten stehen für die Zahlenwerte, die die Funktionen [Clickb](./clickb.md) und [Mouseb](./mouseb.md) zurückgeben. Hat der Benutzer mehr als eine Taste gedrückt, werden die Werte addiert zurückgegeben.

| Rückgabewerte           |       |
|-------------------------|-------|
| Konstante               | Wert  |
| MOUSEBUTTON_NONE        | 0     |
| MOUSEBUTTON_LEFT        | 1     |
| MOUSEBUTTON_RIGHT       | 2     |
| MOUSEBUTTON_CENTER      | 4     |
| MOUSEBUTTON_DOUBLECLICK | 32    |

#### Konstanten für Bildformate

Mit diesen Konstanten teilst du der Anweisung [ImgSave](./imgsave.md) mit, in welchem Format das Grafikfenster gespeichert werden soll.

| Rückgabewerte |       |
|---------------|-------|
| Konstante     | Wert  |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

#### Konstanten für Betriebssystemtypen

Diese Konstanten stehen für die Zahlenwerte, die die Funktion [OsType](./ostype.md) zurückgibt.

| Rückgabewerte    |       |
|------------------|-------|
| Konstante        | Wert  |
| OSTYPE_WINDOWS   | 0     |
| OSTYPE_LINUX     | 1     |
| OSTYPE_MACINTOSH | 2     |
| OSTYPE_ANDROID   | 3     |

#### GetSlice-Konstanten

Mit diesen Konstanten legst du fest, was die Anweisung [GetSlice](./getslice.md) tut.

| Werte der Grafikebenen |       |
|------------------------|-------|
| Konstante              | Wert  |
| SLICE_ALL              | 0     |
| SLICE_PAINT            | 1     |
| SLICE_SPRITE           | 2     |

#### Links zu den einzelnen Seiten

- [Numerische Konstanten](./numericconstants.md)
- [Zeichenkettenkonstanten](./stringconstants.md)
- [Boolesche Konstanten](./booleanconstants.md)
- [Farbkonstanten](./colorconstants.md)
- [Fehlercodes und Konstanten](./errorcodesconstants.md)
- [Variablen- und Ausdruckstypen](./typeofconstants.md)
- [Maustastenkonstanten](./mousebuttonconstants.md)
- [Konstanten für Bildformate](./imagetypeconstants.md)
- [Konstanten für Betriebssystemtypen](./ostypeconstants.md)
- [GetSlice-Konstanten](./sliceconstants.md)
