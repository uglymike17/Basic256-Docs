---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Funktion)

### Format

**subroutine** Unterprogrammname ( ***ref(**Variable**)**,Variable* )\
**call** Unterprogrammname ( *ref(Variable),Variable* )\
\
**function** Funktionsname ( ***ref(**Variable**)**,Variable* )\
Funktionsname ( *ref(Variable),Variable* )\
gibt [Ganzzahl_Ausdruck](./integerexpressions.md) zurück

### Beschreibung

Standardmäßig werden Werte an [Subroutines](./subroutine.md) und [Functions](./function.md) als Wert übergeben. Das heißt, der Wert, den du beim Aufruf angibst, wird in eine Variable kopiert, die der Routine gehört und vollständig lokal in ihr ist.\
Mit der Angabe **ref()** kannst du der Routine stattdessen eine Referenz auf eine Variable oder ein Array übergeben. Ändert die Routine den Wert einer referenzierten Variable, wird die Änderung in Wirklichkeit an der ursprünglichen Variable aus dem Aufruf vorgenommen.

### Beispiel

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # Array-Elemente setzen
       for t = 0 to arraylen-1
          array[t]= t*t
        print array[t]
       next t
    end subroutine

    function totalarray(ref(array),arraylen)
       totalarray = 0
       for t = 0 to arraylen-1
          totalarray += array[t]
       next t
    end function

zeigt\

    0
    1
    4
    9
    16
    25
    36
    49
    64
    81
    total=285

### Siehe auch

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Versionsgeschichte

|          |                |
|----------|----------------|
| 0.9.9.13 | Neu in dieser Version |
