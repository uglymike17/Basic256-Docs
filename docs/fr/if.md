---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (Instruction)

### Format

**if** [expression_booléenne](./booleanexpressions.md) **then** [instruction](./programsyntax.md)\
**if** [expression_booléenne](./booleanexpressions.md) **then** [instruction](./programsyntax.md) **else** [instruction](./programsyntax.md)\
**if** [expression_booléenne](./booleanexpressions.md) **then** [instruction_composée](./compoundstatementprogramsyntax.md)\
**if** [expression_booléenne](./booleanexpressions.md) **then** [instruction_composée](./compoundstatementprogramsyntax.md) **else** [instruction_composée](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [expression_booléenne](./booleanexpressions.md) **then**\
[instruction(s)](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [expression_booléenne](./booleanexpressions.md) **then**\
[instruction(s)](./programsyntax.md)\
**else**\
[instruction(s)](./programsyntax.md)\
**end if**

### Description

Un IF sur une seule ligne évalue *expression_booléenne* : si elle est vraie, les [instruction(s)](./programsyntax.md) qui suivent le then sont exécutées, sinon l’exécution continue à la ligne suivante. Il existe aussi deux formes d’instruction if sur plusieurs lignes : l’une avec un bloc de code à exécuter quand la condition est vraie, l’autre avec un bloc pour le cas vrai et un bloc pour le cas faux.

### Exemple

    print "Devinez ma lettre - appuyez sur une touche"
    # attend que l’utilisateur appuie sur une touche
    do
      a = key
      pause .01
    until a <> 0
    #
    if chr(a) = "Z" then
       print "Bravo, vous avez appuyé sur la touche Z !!!"
    else
       print "Zut, vous avez appuyé sur autre chose."
    end if
    #
    end

### Voir Aussi

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Historique

|         |                |
|---------|----------------|
| 0.9.4g  | If/Then/Else/EndIf sur plusieurs lignes |
| 1.1.0.0 | Ajout du If/Then/Else sur une seule ligne |
