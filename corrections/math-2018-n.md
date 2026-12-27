# Exercice 1 · Géométrie dans l’espace | 3
## 1 Produit vectoriel et plan $(ABC)$ | 1
$\overrightarrow{AB}(1\,;0\,;-2)$ et $\overrightarrow{AC}(-3\,;1\,;4)$.
$$\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}0&1\\-2&4\end{vmatrix}\vec i-\begin{vmatrix}1&-3\\-2&4\end{vmatrix}\vec j+\begin{vmatrix}1&-3\\0&1\end{vmatrix}\vec k=2\vec i+2\vec j+\vec k$$
Ce vecteur est normal à $(ABC)$ : $2x+2y+z+d=0$. Avec $A(0\,;-2\,;-2)$ : $-4-2+d=0$, donc $d=6$.
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=2\vec i+2\vec j+\vec k$ et $(ABC)$ : $2x+2y+z+6=0$
## 2 Sphère $(S)$ | 0.5
$x^2-2x+y^2+z^2-2z-23=0\iff(x-1)^2+y^2+(z-1)^2=23+1+1=25$
=> $(S)$ a pour centre $\Omega(1\,;0\,;1)$ et pour rayon $R=5$.
## 3.a Droite $(\Delta)$ | 0.25
=> $(\Delta)$ passe par $\Omega(1\,;0\,;1)$ et a pour vecteur directeur $\vec n(2\,;2\,;1)$, normal au plan : $x=1+2t$, $y=2t$, $z=1+t$.
## 3.b Point $H$ | 0.5
On remplace dans l’équation du plan : $2(1+2t)+2(2t)+(1+t)+6=0\iff9t+9=0\iff t=-1$.
=> $H(-1\,;-2\,;0)$
## 4 Distance et cercle d’intersection | 0.75
$d(\Omega,(ABC))=\frac{|2+0+1+6|}{\sqrt{4+4+1}}=\frac93=3$. Comme $3<5$, le plan coupe la sphère selon un cercle de rayon $\sqrt{25-9}=4$.
=> $(ABC)$ coupe $(S)$ selon le cercle de rayon $4$ et de centre $H(-1\,;-2\,;0)$, projeté orthogonal de $\Omega$ sur $(ABC)$.
# Exercice 2 · Nombres complexes | 3
## 1 Équation $2z^2+2z+5=0$ | 0.75
$\Delta=4-40=-36=(6i)^2$, donc $z=\frac{-2\pm6i}4$.
=> $z_1=-\frac12-\frac32i$ et $z_2=-\frac12+\frac32i$
## 2.a Forme trigonométrique de $d$ | 0.25
=> $d=\cos\frac{2\pi}3+i\sin\frac{2\pi}3$
## 2.b Affixe de $B$ | 0.5
La rotation de centre $O$ et d’angle $\frac{2\pi}3$ s’écrit $z'=e^{i\frac{2\pi}3}z$, et $e^{i\frac{2\pi}3}=d$.
=> $b=d\cdot a$
## 3.a Affixe de $C$ | 0.75
$\overrightarrow{BC}=\overrightarrow{OA}$, donc $c-b=a$ et $c=b+a$. Alors $c=da+a=a(d+1)=a\left(-\frac12+\frac{\sqrt3}2i+1\right)$.
=> $c=b+a=a\left(\frac12+\frac{\sqrt3}2i\right)$
## 3.b Nature du triangle $OAC$ | 0.75
$\frac ca=\frac12+\frac{\sqrt3}2i=\cos\frac\pi3+i\sin\frac\pi3$.
Donc $\arg\left(\frac ca\right)\equiv\frac\pi3\ [2\pi]$, c’est-à-dire $\left(\overrightarrow{OA},\overrightarrow{OC}\right)\equiv\frac\pi3\ [2\pi]$, et $\left|\frac ca\right|=1$, donc $OC=OA$.
=> $OAC$ est isocèle en $O$ avec un angle de $\frac\pi3$ : il est équilatéral.
# Exercice 3 · Calcul des probabilités | 3
## 1 $p(A)$, $p(B)$ et $p(C)$ | 1.5
Tirage simultané de 3 boules parmi 9 : $\operatorname{card}\Omega=C_9^3=84$ tirages équiprobables.
| | Nombre 1 | Nombre 2 | Total |
| Rouges | 2 | 3 | 5 |
| Blanches | 1 | 3 | 4 |
| Total | 3 | 6 | 9 |
- $A$ : 3 rouges ou 3 blanches, $C_5^3+C_4^3=10+4=14$.
- $B$ : 3 fois le nombre 1 ou 3 fois le nombre 2, $C_3^3+C_6^3=1+20=21$.
- $C$ : 3 rouges portant 2 ou 3 blanches portant 2, $C_3^3+C_3^3=2$.
=> $p(A)=\frac{14}{84}=\frac16$ ; $p(B)=\frac{21}{84}=\frac14$ ; $p(C)=\frac2{84}=\frac1{42}$
## 2.a Paramètres de $X$ | 0.5
On répète 3 fois la même expérience, de façon indépendante.
=> $X$ suit la loi binomiale de paramètres $n=3$ et $p=p(A)=\frac16$.
## 2.b $p(X=1)$ et $p(X=2)$ | 1
=> $p(X=1)=C_3^1\times\frac16\times\left(\frac56\right)^2=3\times\frac{25}{216}=\frac{25}{72}$
=> $p(X=2)=C_3^2\times\left(\frac16\right)^2\times\frac56=3\times\frac5{216}=\frac5{72}$
# Problème · Étude d’une fonction et suite | 11
## I.1 Calcul de $g(0)$ | 0.25
=> $g(0)=e^0-0+0-1=0$
## I.2 Signe de $g$ | 0.5
D’après le tableau, $g$ est strictement croissante sur $\mathbb R$, et $g(0)=0$.
=> $g(x)\le0$ sur $]-\infty\,,0]$ et $g(x)\ge0$ sur $[0,+\infty[$
## II.1.a Limite en $+\infty$ | 0.5
$(x^2-x)e^{-x}+x=\frac{x^2}{e^x}-\frac x{e^x}+x$. Or $\frac{x^2}{e^x}\to0$ et $\frac x{e^x}\to0$ en $+\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$
## II.1.b Asymptote oblique | 0.75
$f(x)-x=\frac{x^2}{e^x}-\frac x{e^x}\to0$ en $+\infty$.
=> La droite $(D)$ d’équation $y=x$ est asymptote à $(C)$ au voisinage de $+\infty$.
## II.1.c Limite en $-\infty$ | 0.5
$\frac{x^2-x+xe^x}{e^x}=(x^2-x)e^{-x}+x=f(x)$.
En $-\infty$ : $x^2-x\to+\infty$ et $xe^x\to0$, donc le numérateur tend vers $+\infty$ ; et $e^x\to0^+$.
=> $\lim\limits_{x\to-\infty}f(x)=+\infty$
## II.1.d Branche infinie en $-\infty$ | 0.5
$\frac{f(x)}x=(x-1)e^{-x}+1$. En $-\infty$ : $x-1\to-\infty$ et $e^{-x}\to+\infty$.
=> $\lim\limits_{x\to-\infty}\frac{f(x)}x=-\infty$ : $(C)$ admet en $-\infty$ une branche parabolique de direction l’axe des ordonnées.
## II.2.a Signe de $f(x)-x$ | 0.25
=> $f(x)-x=(x^2-x)e^{-x}$ et $e^{-x}>0$ : $f(x)-x$ et $x^2-x$ ont le même signe.
## II.2.b Position de $(C)$ et $(D)$ | 0.5
$x^2-x=x(x-1)$ est positif ou nul sur $]-\infty\,,0]$ et sur $[1,+\infty[$, négatif ou nul sur $[0,1]$.
=> $(C)$ est au-dessus de $(D)$ sur $]-\infty\,,0]$ et sur $[1,+\infty[$, et en dessous de $(D)$ sur $[0,1]$.
## II.3.a Dérivée | 0.75
$$f'(x)=(2x-1)e^{-x}-(x^2-x)e^{-x}+1=(-x^2+3x-1)e^{-x}+e^xe^{-x}$$
=> $f'(x)=(e^x-x^2+3x-1)e^{-x}=g(x)e^{-x}$
## II.3.b Sens de variation | 0.5
=> $e^{-x}>0$, donc $f'(x)$ a le signe de $g(x)$ : $f$ est décroissante sur $]-\infty\,,0]$ et croissante sur $[0,+\infty[$.
## II.3.c Tableau de variations | 0.25
|~ $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | ^$+\infty$ | $\searrow$ | _$0$ | $\nearrow$ | ^$+\infty$ |
## II.4.a Dérivée seconde | 0.25
$f'(x)=(-x^2+3x-1)e^{-x}+1$, donc $f''(x)=(-2x+3)e^{-x}-(-x^2+3x-1)e^{-x}$.
=> $f''(x)=(x^2-5x+4)e^{-x}$
## II.4.b Points d’inflexion | 0.5
$x^2-5x+4=(x-1)(x-4)$ s’annule en 1 et en 4 en changeant de signe.
=> $(C)$ admet deux points d’inflexion, d’abscisses 1 et 4.
## II.5 Courbe | 1
@plot {"x":[-2,6],"y":[-1,6],"size":46,"f":[["(x*x-x)*exp(-x)+x",[-2,6],"C",[-1.35,5.5]],["x",[-1,6],"D",[5.6,5.15]]],"p":[[0,0,""],[1,1,""],[4,4.22,""]]}
$(C)$ coupe $(D)$ en $O$ et au point $(1\,;1)$. La tangente en $O$ est horizontale.
## II.6.a Primitive et intégrale | 0.5
$H'(x)=(2x+2)e^{-x}-(x^2+2x+2)e^{-x}=-x^2e^{-x}=h(x)$. Donc :
$$\int_0^1x^2e^{-x}dx=-\left[(x^2+2x+2)e^{-x}\right]_0^1=2-5e^{-1}$$
=> $\int_0^1x^2e^{-x}dx=\frac{2e-5}e$
## II.6.b Intégration par parties | 0.75
On pose $u(x)=x$ et $v'(x)=e^{-x}$ : $u'(x)=1$ et $v(x)=-e^{-x}$.
$$\int_0^1xe^{-x}dx=\left[-xe^{-x}\right]_0^1+\int_0^1e^{-x}dx=-\frac1e+\left(1-\frac1e\right)$$
=> $\int_0^1xe^{-x}dx=1-\frac2e=\frac{e-2}e$
## II.6.c Aire | 0.75
Sur $[0,1]$, $(C)$ est en dessous de $(D)$, et l’unité d’aire vaut $1\,\text{cm}^2$ :
$$\mathcal A=\int_0^1(x-f(x))\,dx=\int_0^1xe^{-x}dx-\int_0^1x^2e^{-x}dx=\frac{e-2}e-\frac{2e-5}e$$
=> $\mathcal A=\frac{3-e}e\,\text{cm}^2\approx0{,}10\,\text{cm}^2$
## III.1 Encadrement de $u_n$ | 0.75
**Initialisation.** $u_0=\frac12$ et $0\le\frac12\le1$.
**Hérédité.** Si $0\le u_n\le1$, alors $f(0)\le f(u_n)\le f(1)$, car $f$ est croissante sur $[0,+\infty[$. Or $f(0)=0$ et $f(1)=1$. Donc $0\le u_{n+1}\le1$.
=> Pour tout $n\in\mathbb N$ : $0\le u_n\le1$
## III.2 Monotonie | 0.5
=> $u_n\in[0,1]$, donc d’après II.2.b $u_{n+1}-u_n=f(u_n)-u_n\le0$ : la suite $(u_n)$ est décroissante.
## III.3 Convergence et limite | 0.75
$(u_n)$ est décroissante et minorée par 0, donc elle converge vers un réel $\ell$. $f$ est continue sur $[0,1]$ et $f([0,1])=[0,1]$, donc $f(\ell)=\ell$.
$f(\ell)=\ell\iff(\ell^2-\ell)e^{-\ell}=0\iff\ell=0$ ou $\ell=1$. Or $(u_n)$ est décroissante : $\ell\le u_0=\frac12$.
=> $\lim\limits_{n\to+\infty}u_n=0$
