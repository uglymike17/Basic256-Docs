---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Opdracht)

### Formaat

**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then** [opdracht](./programsyntax.md)\
**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then** [opdracht](./programsyntax.md) **else** [opdracht](./programsyntax.md)\
**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then** [compound_statement](./compoundstatementprogramsyntax.md)\
**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then** [compound_statement](./compoundstatementprogramsyntax.md) **else** [compound_statement](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then**\
[opdracht(en)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [booleaanse_uitdrukking](./booleanexpressions.md) **then**\
[opdracht(en)](./programsyntax.md)\
**else**\
[opdracht(en)](./programsyntax.md)\
**end if**

### Beschrijving

Een IF op één regel test de *booleaanse_uitdrukking*; is die waar, dan worden de [opdracht(en)](./programsyntax.md) na de then uitgevoerd, anders gaat het programma verder op de volgende regel. Er zijn ook twee vormen van een if over meerdere regels: een met alleen een blok voor 'waar', en een met een blok voor 'waar' en een blok voor 'onwaar'.

### Voorbeeld

    print "Raad mijn letter - druk op een toets"
    # wacht tot de gebruiker op een toets drukt
    do
      a = key
      pause .01
    until a <> 0
    #
    if chr(a) = "Z" then
       print "Joepie, je drukte op de Z!!!"
    else
       print "Jammer, je drukte op iets anders."
    end if
    #
    end

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|         |                                         |
|---------|-----------------------------------------|
| 0.9.4g  | If/Then/Else/EndIf over meerdere regels |
| 1.1.0.0 | If/Then/Else op één regel toegevoegd    |
