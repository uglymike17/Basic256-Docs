---
title: "स्थिरांक"
sidebar_label: "स्थिरांक"
---

## स्थिरांक

## संख्यात्मक स्थिरांक

संख्यात्मक स्थिरांक अंकों से बनते हैं; ऋणात्मक संख्या दिखाने के लिए आगे वैकल्पिक ऋण चिह्न, और दशमलव संख्या के लिए वैकल्पिक दशमलव बिंदु के बाद और अंक हो सकते हैं। संख्याएँ दो प्रकार की होती हैं: 1) पूर्णांक और 2) दशमलव संख्याएँ।

उदाहरण:

| पूर्णांक |
|----------|
| 10       |
| -2345    |
| 0        |

धनात्मक पूर्णांक बाइनरी (आधार 2), ऑक्टल (आधार 8) और हेक्साडेसिमल (आधार 16) में भी लिखे जा सकते हैं। बाइनरी मानों के आगे 0b (0b1110 = 14), ऑक्टल के आगे 0o (0o177 = 127) और हेक्साडेसिमल के आगे 0x (0xff = 255) लगाएँ।

| दशमलव संख्याएँ |
|----------------|
| -234.567       |
| 56.87          |
| 0.0123         |
| PI             |

बहुत बड़ी और बहुत छोटी संख्याएँ वैज्ञानिक E संकेतन में भी लिखी जा सकती हैं (संस्करण 0.9.9.46 में जोड़ा गया)। <https://hi.wikipedia.org/wiki/वैज्ञानिक_संकेतन>

| वैज्ञानिक E संकेतन |              |
|--------------------|--------------|
| E संकेतन           | दशमलव संख्या |
| 2e0                | 2            |
| 3e2                | 300          |
| 1.234e10           | 12340000000  |
| -5.3e4             | -53000       |
| 2e-1               | 0.2          |
| 5.12e-9            | 0.00000000512 |
## स्ट्रिंग स्थिरांक

स्ट्रिंग स्थिरांक दोहरे उद्धरण चिह्नों (“) या एकल उद्धरण चिह्नों (’) में घिरे शून्य या अधिक अक्षर होते हैं।

### उदाहरण

|                   |
|-------------------|
| ‘I said “Hello.”’ |
| “Tuesday Rocks”   |
| ‘123’             |
| “it is Smith’s”   |
## बूलियन स्थिरांक

बूलियन मान दो मानों — सत्य और असत्य — को दर्शाते हैं। *true* और *false* नाम के स्थिरांक पहले से तय हैं, जो क्रमशः 1 और 0 को दर्शाते हैं। किसी जाँच में शून्य के अलावा हर संख्या सत्य है, और स्ट्रिंग तब तक सत्य है जब तक वह खाली न हो।

### उदाहरण

| सत्य मान      | असत्य मान          |
|---------------|--------------------|
| TRUE          | FALSE              |
| 1             | 0                  |
| -56           | 0.0                |
| 9.9           | “” (खाली स्ट्रिंग) |
| “something”   |                    |

#### रंग स्थिरांक और RGB मान

ये मान [Color](./color.md) स्टेटमेंट इस्तेमाल करता है, इन्हें [RGB](./rgb.md) से बनाया जा सकता है, और [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md) और [pixel](./pixel.md) फ़ंक्शन इन्हें लौटाते हैं।

| रंग स्थिरांक (नाम) | ARGB मान | पूर्णांक |  |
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
#### चर और व्यंजक के प्रकार

ये स्थिरांक [TypeOf](./typeof.md) फ़ंक्शन द्वारा लौटाए गए संख्यात्मक मानों को दर्शाते हैं।

| लौटाए गए मान    |     |                    |
|-----------------|-----|--------------------|
| स्थिरांक        | मान | प्रकार             |
| TYPE_UNASSIGNED | 0   | बिना मान वाला चर   |
| TYPE_INT        | 1   | पूर्णांक           |
| TYPE_FLOAT      | 2   | दशमलव संख्या       |
| TYPE_STRING     | 3   | स्ट्रिंग           |
| TYPE_ARRAY      | 4   | ऐरे चर             |
| TYPE_REF        | 5   | चर का संदर्भ       |
| TYPE_MAP        | 6   | मैप                |

#### त्रुटि कोड और स्थिरांक

यह [LastError](./lasterror.md) फ़ंक्शन द्वारा लौटाए गए रनटाइम त्रुटि नंबरों और [LastErrorMessage](./lasterrormessage.md) फ़ंक्शन द्वारा लौटाए गए त्रुटि संदेशों की सूची है। संदेश अंग्रेज़ी में ही हैं, जैसे BASIC-256 उन्हें दिखाता है।

##### न पकड़ी जा सकने वाली त्रुटियाँ

|  |  |  |
|----|----|----|
| त्रुटि \# |  | त्रुटि विवरण |
| -1 | ERROR_NOSUCHLABEL | No such label %VARNAME% |
| -2 | ERROR_NEXTNOFOR | Next without FOR |
| -3 | ERROR_NOTARRAY | Variable %VARNAME% is not an array |
| -5 | ERROR_ARGUMENTCOUNT | Number of arguments passed does not match FUNCTION/SUBROUTINE definition |
| -6 | ERROR_MAXRECURSE | Maximum levels of recursion exceeded |
| -7 | ERROR_STACKUNDERFLOW | Stack Underflow Error |
| -8 | ERROR_BADCALLFUNCTION | Function was not called correctly |
| -9 | ERROR_BADCALLSUBROUTINE | Subroutine was not called correctly |
##### पकड़ी जा सकने वाली त्रुटियाँ

|  |  |  |
|----|----|----|
| त्रुटि \# |  | त्रुटि विवरण |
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
##### चेतावनियाँ

|  |  |  |
|----|----|----|
| त्रुटि \# |  | त्रुटि विवरण |
| 65536+ERROR_TYPECONV | WARNING_TYPECONV | Unable to convert string to number, zero used |
| 65536+ERROR_WAVNOTSEEKABLE | WARNING_WAVNOTSEEKABLE | Media file is not seekable |
| 65536+ERROR_WAVNODURATION | WARNING_WAVNODURATION | Duration is not available for media file |
| 65536+ERROR_VARNOTASSIGNED | WARNING_VARNOTASSIGNED | Variable %VARNAME% has not been assigned a value |
| 65536+ERROR_LONGRANGE | WARNING_LONGRANGE | Number exceeds long integer range () |
| 65536+ERROR_INTEGERRANGE | WARNING_INTEGERRANGE | Number exceeds integer range () |
#### माउस बटन स्थिरांक

ये स्थिरांक [Clickb](./clickb.md) और [Mouseb](./mouseb.md) फ़ंक्शनों द्वारा लौटाए गए संख्यात्मक मानों को दर्शाते हैं। अगर उपयोगकर्ता ने एक से अधिक बटन दबाए हैं, तो लौटाए जाने पर मान जुड़ जाते हैं।

| लौटाए गए मान            |     |
|-------------------------|-----|
| स्थिरांक                | मान |
| MOUSEBUTTON_NONE        | 0   |
| MOUSEBUTTON_LEFT        | 1   |
| MOUSEBUTTON_RIGHT       | 2   |
| MOUSEBUTTON_CENTER      | 4   |
| MOUSEBUTTON_DOUBLECLICK | 32  |

#### इमेज सेव प्रकार स्थिरांक

ये स्थिरांक [ImgSave](./imgsave.md) स्टेटमेंट को बताते हैं कि ग्राफ़िक्स विंडो को किस प्रारूप में सेव करना है।

| लौटाए गए मान  |       |
|---------------|-------|
| स्थिरांक      | मान   |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

#### ऑपरेटिंग सिस्टम प्रकार स्थिरांक

ये स्थिरांक [OsType](./ostype.md) फ़ंक्शन द्वारा लौटाए गए संख्यात्मक मानों को दर्शाते हैं।

| लौटाए गए मान     |     |
|------------------|-----|
| स्थिरांक         | मान |
| OSTYPE_WINDOWS   | 0   |
| OSTYPE_LINUX     | 1   |
| OSTYPE_MACINTOSH | 2   |
| OSTYPE_ANDROID   | 3   |

#### GetSlice स्थिरांक

ये स्थिरांक [GetSlice](./getslice.md) स्टेटमेंट की क्रिया तय करते हैं।

| ग्राफ़िक्स परतों के मान |     |
|-------------------------|-----|
| स्थिरांक                | मान |
| SLICE_ALL               | 0   |
| SLICE_PAINT             | 1   |
| SLICE_SPRITE            | 2   |

#### अलग पृष्ठों के लिंक

- [संख्यात्मक स्थिरांक](./numericconstants.md)
- [स्ट्रिंग स्थिरांक](./stringconstants.md)
- [बूलियन स्थिरांक](./booleanconstants.md)
- [रंग स्थिरांक](./colorconstants.md)
- [त्रुटि कोड और स्थिरांक](./errorcodesconstants.md)
- [चर और व्यंजक के प्रकार](./typeofconstants.md)
- [माउस बटन स्थिरांक](./mousebuttonconstants.md)
- [इमेज सेव प्रकार स्थिरांक](./imagetypeconstants.md)
- [ऑपरेटिंग सिस्टम प्रकार स्थिरांक](./ostypeconstants.md)
- [GetSlice स्थिरांक](./sliceconstants.md)
