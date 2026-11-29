---
title: "Dir"
sidebar_label: "Dir"
---

## Dir (फ़ंक्शन)

### प्रारूप

**dir** ( )\
**dir** ( *फ़ोल्डर_नाम* )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

एक *फ़ोल्डर* खोलकर उसमें मौजूद फ़ाइलों या फ़ोल्डरों के नाम पढ़ता है।

### उदाहरण

    f$ = dir("c:\")
    while f$ <> ""
       print f$
       f$ = dir()
    end while

यह कुछ ऐसा दिखाएगा:

    $Recycle.Bin
    autoexec.bat
    Backup
    Boot
    bootmgr
    Documents and Settings
    IO.SYS
    MSDOS.SYS
    MSOCache
    pagefile.sys
    Program Files
    ProgramData
    System Volume Information
    temp
    Users
    Windows

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.55 | इस संस्करण में नया |
