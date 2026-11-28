---
title: "Mat"
sidebar_label: "Mat"
---

## Mat Add, Mat Sub, Mat Mul, Mat Trn, Mat Inv (Instructions)

### Format

**mat add** [destination](./variables.md) = [matriceA](./arrays.md) + [matriceB](./arrays.md)\
**mat add** [destination](./variables.md) = [matriceA](./arrays.md) + [nombre](./numericexpressions.md)\
**mat sub** [destination](./variables.md) = [matriceA](./arrays.md) - [matriceB](./arrays.md)\
**mat sub** [destination](./variables.md) = [matriceA](./arrays.md) - [nombre](./numericexpressions.md)\
**mat mul** [destination](./variables.md) = [matriceA](./arrays.md) \* [matriceB](./arrays.md)\
**mat mul** [destination](./variables.md) = [matriceA](./arrays.md) \* [nombre](./numericexpressions.md)\
**mat trn** [destination](./variables.md) = [matriceA](./arrays.md)\
**mat inv** [destination](./variables.md) = [matriceA](./arrays.md)

L’espace dans le nom de l’instruction est facultatif : **matadd** et **mat add** sont la même instruction.

### Description

Les instructions **mat** font des calculs sur des [tableaux](./arrays.md) entiers d’un seul coup. Ce ne sont pas un nouveau type de variable — les matrices sont des tableaux BASIC-256 ordinaires, créés avec [Dim](./dim.md) et lus avec des crochets comme n’importe quel autre tableau.

Un tableau se lit en **lignes par colonnes**, comme l’écrit [Dim](./dim.md). Ainsi

    dim Position(200,2)

est une matrice de 200 lignes et 2 colonnes :

    x1    y1
    x2    y2
    ...
    x200  y200

[a\[?,\]](./arraylength.md) donne le nombre de lignes et [a\[,?\]](./arraylength.md) le nombre de colonnes. Un tableau à une dimension, **dim** a(10), compte comme une ligne de dix colonnes.

La destination n’a pas besoin d’exister au préalable, ni d’avoir la bonne forme — elle prend la forme du résultat. La destination peut aussi être l’une des sources : **mat add** Position = Position + Velocity est permis et fait ce qu’il annonce.

Les nombres entiers restent entiers. Additionner deux matrices d’entiers donne une matrice d’entiers, exactement comme **a + b** pour deux valeurs simples, et une seule valeur décimale dans l’une des matrices rend le résultat décimal. La seule exception est **mat inv**, dont le résultat est toujours décimal.

#### Mat Add et Mat Sub

Additionne ou soustrait élément par élément. Les deux matrices doivent avoir le même nombre de lignes et le même nombre de colonnes.

    mat add C = A + B

|                |     |                  |     |                  |
|----------------|-----|------------------|-----|------------------|
| A =            |     | B =              |     | C =              |
| 1&nbsp;&nbsp;2 | +   | 10&nbsp;&nbsp;20 | =   | 11&nbsp;&nbsp;22 |
| 3&nbsp;&nbsp;4 |     | 30&nbsp;&nbsp;40 |     | 33&nbsp;&nbsp;44 |

Quand le second opérande est un simple nombre au lieu d’une matrice, ce nombre est ajouté à chaque élément (ou retranché de chaque élément).

    mat add C = A + 100
    mat sub C = A - offset

#### Mat Mul

**mat mul** est le produit matriciel des mathématiciens, pas une multiplication élément par élément. La première matrice doit avoir autant de colonnes que la seconde a de lignes, et le résultat a les lignes de la première et les colonnes de la seconde.

    mat mul C = A * B

|                |     |                |     |                  |
|----------------|-----|----------------|-----|------------------|
| A =            | \*  | B =            | =   | C =              |
| 1&nbsp;&nbsp;2 |     | 5&nbsp;&nbsp;6 |     | 19&nbsp;&nbsp;22 |
| 3&nbsp;&nbsp;4 |     | 7&nbsp;&nbsp;8 |     | 43&nbsp;&nbsp;50 |

Un vecteur est simplement une matrice d’une colonne : une matrice 3 x 3 multipliée par un vecteur 3 x 1 donne un vecteur 3 x 1.

Quand le second opérande est un simple nombre, chaque élément est multiplié par ce nombre.

    mat mul C = A * 2

#### Mat Trn

Transposée. La ligne r, colonne c du résultat est la ligne c, colonne r de la source : une matrice n x m devient une matrice m x n.

    mat trn T = Position

|                |     |                             |
|----------------|-----|-----------------------------|
| Position =     |     | T =                         |
| 1&nbsp;&nbsp;2 |     | 1&nbsp;&nbsp;3&nbsp;&nbsp;5 |
| 3&nbsp;&nbsp;4 |     | 2&nbsp;&nbsp;4&nbsp;&nbsp;6 |
| 5&nbsp;&nbsp;6 |     |                             |

#### Mat Inv

L’inverse d’une matrice carrée — la matrice qui, multipliée par l’originale, donne la matrice identité. Elle est calculée par élimination de Gauss avec pivot partiel, ce qui la rend aussi précise que le permet le calcul décimal.

    mat inv Inverse = Transformation

La matrice doit être carrée et non singulière. Une matrice singulière (sans inverse) est signalée par une erreur plutôt que remplie de nombres sans signification.

### Erreurs

|                                                                           |                          |
|---------------------------------------------------------------------------|--------------------------|
| Les deux matrices n’ont pas les mêmes nombres de lignes et de colonnes    | **mat add**, **mat sub** |
| La première matrice n’a pas autant de colonnes que la seconde a de lignes | **mat mul**              |
| La matrice n’est pas carrée                                               | **mat inv**              |
| La matrice est singulière et n’a pas d’inverse                            | **mat inv**              |
| Une source est une valeur simple et non un tableau                        | toutes                   |
| Un élément d’une source n’a jamais reçu de valeur                         | toutes                   |

Toutes ces erreurs peuvent être interceptées avec [Try/Catch](./try.md) ou [OnError](./onerror.md).

### Exemple

    dim A(2,2)
    A[0,0] = 1 : A[0,1] = 2
    A[1,0] = 3 : A[1,1] = 4

    dim B(2,2)
    B[0,0] = 5 : B[0,1] = 6
    B[1,0] = 7 : B[1,1] = 8

    mat add C = A + B
    print "A + B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat sub C = B - A
    print "B - A     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * B
    print "A * B     " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * 10
    print "A * 10    " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat trn C = A
    print "transposée " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat inv C = A
    print "inverse   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

    mat mul C = A * C
    print "A * A-1   " + C[0,0] + " " + C[0,1] + " " + C[1,0] + " " + C[1,1]

affiche

    A + B     6 8 10 12
    B - A     4 4 4 4
    A * B     19 22 43 50
    A * 10    10 20 30 40
    transposée 1 3 2 4
    inverse   -2.0 1.0 1.5 -0.5
    A * A-1   1.0 0.0 0.0 1.0

### Exemple - Un système de particules

Voilà à quoi sert **mat**. Deux cents particules sont stockées dans des matrices, une ligne chacune : Position contient un x et un y, Velocity (vitesse) un dx et un dy, et Acceleration la force qui s’exerce sur chacune. Toute l’étape de physique pour les deux cents particules tient en deux instructions, sans aucune boucle [For](./for.md). La seule boucle qui reste dans l’image est celle qui dessine.

    N = 200
    W = 500
    H = 500
    R = 2

    graphsize W, H
    fastgraphics

    dim Position(N,2)
    dim Velocity(N,2)
    for i = 0 to N-1
       Position[i,0] = int(rand * W)
       Position[i,1] = int(rand * H)
       Velocity[i,0] = rand * 10 - 5
       Velocity[i,1] = rand * 10 - 5
    next i

    # la gravité, comme une force sur chaque particule
    dim Acceleration(N,2)
    for i = 0 to N-1
       Acceleration[i,0] = 0
       Acceleration[i,1] = 0.06
    next i

    # une matrice de transformation qui fait tourner une direction de 3 degrés,
    # et la matrice qui annule cette rotation
    ANGLE = radians(3)
    dim Spin(2,2)
    Spin[0,0] = cos(ANGLE)  : Spin[0,1] = sin(ANGLE)
    Spin[1,0] = -sin(ANGLE) : Spin[1,1] = cos(ANGLE)
    dim Unspin(2,2)
    mat inv Unspin = Spin

    frame = 0
    while true

       # la physique : 200 particules, deux instructions, aucune boucle
       mat add Velocity = Velocity + Acceleration
       mat add Position = Position + Velocity

       # et un seul produit matriciel fait tourner les 200 directions d’un coup
       swirl = frame % 300
       if swirl < 40 then mat mul Velocity = Velocity * Spin
       if swirl >= 150 and swirl < 190 then mat mul Velocity = Velocity * Unspin

       # le rebond demande une réponse différente pour chaque particule, la seule
       # chose qu’une opération matricielle ne peut pas donner -- mais il n’en
       # reste qu’un test et un changement de signe
       for i = 0 to N-1
          if Position[i,0] < R then Position[i,0] = R : Velocity[i,0] = abs(Velocity[i,0])
          if Position[i,0] > W-R then Position[i,0] = W-R : Velocity[i,0] = -abs(Velocity[i,0])
          if Position[i,1] < R then Position[i,1] = R : Velocity[i,1] = abs(Velocity[i,1])
          if Position[i,1] > H-R then Position[i,1] = H-R : Velocity[i,1] = -abs(Velocity[i,1]) * 0.92
       next i

       clg
       color rgb(40,120,255)
       for i = 0 to N-1
          circle Position[i,0], Position[i,1], R
       next i
       refresh

       frame = frame + 1
       pause 0.01
    end while

dessine\
![Mat](@site/static/img/wiki/mat.png)

L’intérêt n’est pas que le programme soit plus court. C’est que le calcul se fait à l’intérieur de BASIC-256 au lieu d’une instruction interprétée à la fois : les deux mêmes lignes coûtent à peu près autant qu’il y ait deux cents particules ou deux mille. Donnez une valeur différente à chaque ligne d’Acceleration et chaque particule a sa propre force, sans rien changer à la boucle.

Ce programme est fourni avec BASIC-256 sous le nom **Examples/Simulations/MatrixParticles.kbs**.

### Voir Aussi

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Tableaux](./arrays.md), [Cross](./cross.md), [Dim](./dim.md), [Dot](./dot.md), [Norm](./norm.md), [OnError](./onerror.md), [Redim](./redim.md), [Try](./try.md), [Unit](./unit.md), [Opérateurs vectoriels](./vectoroperators.md)

### Historique

|       |                         |
|-------|-------------------------|
| 2.1.2 | Nouveau dans la version |
