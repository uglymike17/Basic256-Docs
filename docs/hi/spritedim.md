---
title: "Spritedim"
sidebar_label: "Spritedim"
---

## Spritedim (स्टेटमेंट)

### प्रारूप

**spritedim** *धनात्मक_पूर्णांक_व्यंजक*\
**spritedim** ( *धनात्मक_पूर्णांक_व्यंजक* )

### विवरण

मेमोरी में स्प्राइटों के लिए जगह बनाता है। प्रोग्राम में स्प्राइटों तक 0 से n-1 तक की स्प्राइट संख्या से पहुँचा जाता है।

### उदाहरण

    # संख्या 0 वाला एक स्प्राइट बनाता है
    clg
    fastgraphics
    spritedim 1
    a$="Basic 256"
    Text 0,0,a$
    spriteslice 0,0,0,textwidth (a$),textheight()
    spriteshow 0

    # स्प्राइट को घुमाता और बड़ा करता है
    for n=0 to 2*pi step .002
    clg
    spriteplace 0,150,150,n,n
    refresh
    next n

### यह भी देखें

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6n | इस संस्करण में नया |
