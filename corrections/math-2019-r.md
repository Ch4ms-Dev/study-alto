# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.75
$\overrightarrow{AB}(2\,;-3\,;4)$ et $\overrightarrow{AC}(0\,;-1\,;1)$.
$$\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}-3&-1\\4&1\end{vmatrix}\vec i-\begin{vmatrix}2&0\\4&1\end{vmatrix}\vec j+\begin{vmatrix}2&0\\-3&-1\end{vmatrix}\vec k$$
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec i-2\vec j-2\vec k$
## 1.b Équation du plan $(ABC)$ | 0.5
L’équation est $x-2y-2z+d=0$. Avec $A(1\,;2\,;2)$ : $1-4-4+d=0$, donc $d=7$.
=> $(ABC)$ : $x-2y-2z+7=0$
## 2 Sphère $(S)$ | 0.75
? L’ensemble des points $M$ tels que $\overrightarrow{ME}\cdot\overrightarrow{MF}=0$ est la sphère de diamètre $[EF]$.
Le centre est le milieu de $[EF]$ : $\left(\frac{5-1}2\,;\frac{1+1}2\,;\frac{4+12}2\right)=(2\,;1\,;8)$. Le rayon est $\frac{EF}2=\frac{\sqrt{(-6)^2+0^2+8^2}}2=\frac{10}2$.
=> $(S)$ est la sphère de centre $\Omega(2\,;1\,;8)$ et de rayon $R=5$.
## 3.a Distance du centre au plan | 0.5
=> $d(\Omega,(ABC))=\frac{|2-2-16+7|}{\sqrt{1+4+4}}=\frac93=3$
## 3.b Intersection | 0.5
=> $d=3<R=5$ : le plan coupe $(S)$ selon un cercle $(\Gamma)$ de rayon $r=\sqrt{R^2-d^2}=\sqrt{25-9}=4$.
# Exercice 2 · Nombres complexes | 3
## 1.a Équation $z^2-3z+3=0$ | 0.75
$\Delta=9-12=-3=(i\sqrt3)^2$.
=> $z_1=\frac32-\frac{\sqrt3}2i$ et $z_2=\frac32+\frac{\sqrt3}2i$
## 1.b Forme trigonométrique de $a$ | 0.5
$|a|=\sqrt{\frac94+\frac34}=\sqrt3$, donc $a=\sqrt3\left(\frac{\sqrt3}2+\frac12i\right)$.
=> $a=\sqrt3\left(\cos\frac\pi6+i\sin\frac\pi6\right)$
## 2 Calcul de $b^2$ | 0.5
=> $b^2=\frac24(1+i)^2=\frac12\times2i=i$
## 3 Égalité $h^4+1=a$ | 0.5
Formule de Moivre : $h^4=\cos\frac{4\pi}{12}+i\sin\frac{4\pi}{12}=\cos\frac\pi3+i\sin\frac\pi3=\frac12+\frac{\sqrt3}2i$.
=> $h^4+1=\frac32+\frac{\sqrt3}2i=a$
## 4.a Affixe de $C$ | 0.5
La rotation de centre $O$ et d’angle $\frac\pi2$ s’écrit $z'=e^{i\frac\pi2}z=iz$.
=> $c=ib$
## 4.b Nature du triangle $OBC$ | 0.25
=> $OB=OC$ et $\left(\overrightarrow{OB},\overrightarrow{OC}\right)\equiv\frac\pi2\ [2\pi]$ : $OBC$ est rectangle et isocèle en $O$.
# Exercice 3 · Calcul des probabilités | 3
## 1 $p(A)$ et $p(B)$ | 2
Trois tirages successifs avec remise dans une urne de 6 boules : $\operatorname{card}\Omega=6^3=216$ tirages équiprobables.
- $A$ : trois rouges, trois blanches ou trois noires, donc $1^3+2^3+3^3=36$ tirages.
- $B$ : chaque boule est rouge ou noire, donc $4^3=64$ tirages.
=> $p(A)=\frac{36}{216}=\frac16$ et $p(B)=\frac{64}{216}=\frac{8}{27}$
## 2 $p(C)$ | 1
? N’oublie pas de choisir la **place** de la boule non blanche : 3 possibilités.
$\operatorname{card}C=3\times2^2\times4=48$
=> $p(C)=\frac{48}{216}=\frac29$
# Problème · Étude d’une fonction et suite | 11
## Partie 1 · 1.a Limite en $-\infty$ | 0.5
$\frac{x-2}x\to1$ et $e^{x-4}\to0$.
=> $\lim\limits_{x\to-\infty}f(x)=2$ : la droite $y=2$ est asymptote horizontale à $(C)$ en $-\infty$.
## 1.b Limite en $0$ | 0.5
$(x-2)^2\to4$ et $x^2\to0^+$, donc $\left(\frac{x-2}x\right)^2\to+\infty$. De plus $e^{x-4}\to e^{-4}>0$.
=> $\lim\limits_{x\to0}f(x)=+\infty$ : la droite $x=0$ est asymptote verticale à $(C)$.
## 2.a Limite en $+\infty$ | 0.5
=> $\left(\frac{x-2}x\right)^2\to1$ et $e^{x-4}\to+\infty$, donc $\lim\limits_{x\to+\infty}f(x)=+\infty$
## 2.b Branche infinie | 0.5
$$\frac{f(x)}x=\frac2x+8\left(\frac{x-2}x\right)^2\times\frac{e^x}x\times e^{-4}\to+\infty$$
car $\frac{e^x}x\to+\infty$.
=> $(C)$ admet en $+\infty$ une branche parabolique de direction l’axe des ordonnées.
## 3.a Dérivée | 0.75
$\left(\frac{x-2}x\right)'=\frac2{x^2}$, donc :
$$f'(x)=8\left[2\times\frac{x-2}x\times\frac2{x^2}+\left(\frac{x-2}x\right)^2\right]e^{x-4}=\frac{8(x-2)\left[4+x(x-2)\right]e^{x-4}}{x^3}$$
=> $f'(x)=\frac{8(x-2)(x^2-2x+4)e^{x-4}}{x^3}$
## 3.b Signe de $x^2-2x+4$ | 0.25
=> $x^2-2x+4=(x-1)^2+3>0$ pour tout $x\in\mathbb R$
## 3.c Sens de variation | 0.75
$e^{x-4}>0$ et $x^2-2x+4>0$ : $f'(x)$ a le signe de $\frac{x-2}{x^3}$.
- Si $x<0$ : $x-2<0$ et $x^3<0$, donc $f'(x)>0$.
- Si $0<x<2$ : $x-2<0$ et $x^3>0$, donc $f'(x)<0$.
- Si $x>2$ : $f'(x)>0$.
=> $f$ est strictement décroissante sur $]0,2]$, strictement croissante sur $]-\infty\,,0[$ et sur $[2,+\infty[$.
## 3.d Tableau de variations | 0.5
|~ $x$ | $-\infty$ | | $0$ | | $2$ | | $+\infty$ |
| $f'(x)$ | | $+$ | // | $-$ | $0$ | $+$ | |
| $f(x)$ | _$2$ | $\nearrow$ | ^$+\infty$ // $+\infty$ | $\searrow$ | _$2$ | $\nearrow$ | ^$+\infty$ |
## 4 Courbe | 1
@plot {"x":[-5,7],"y":[-1,10],"size":36,"f":[["2+8*((x-2)/x)**2*exp(x-4)",[-5,-0.03],"C",[-1.2,8.6]],["2+8*((x-2)/x)**2*exp(x-4)",[0.03,7],"",[0,0]],["2",[-5,7],"y = 2",[-4.6,1.35]]],"p":[[2,2,""],[4,4,""]]}
La tangente est horizontale au point $(2\,;2)$. $(C)$ passe par le point $(4\,;4)$.
## 5.a Primitive de $h$ | 0.5
=> $H'(x)=-\frac1{x^2}e^{x-4}+\frac1xe^{x-4}=\frac{x-1}{x^2}e^{x-4}=h(x)$ : $H$ est une primitive de $h$ sur $[2,4]$.
## 5.b Autre écriture de $f$ | 0.25
$8\left(\frac{x-2}x\right)^2=\frac{8(x^2-4x+4)}{x^2}=8-\frac{32(x-1)}{x^2}$
=> $f(x)=2+8e^{x-4}-32\frac{(x-1)}{x^2}e^{x-4}$
## 5.c Intégrale | 0.5
=> $\int_2^4e^{x-4}dx=\left[e^{x-4}\right]_2^4=1-e^{-2}$
## 5.d Aire | 0.75
$f>0$ sur $[2,4]$ et l’unité d’aire vaut $1\,\text{cm}^2$ :
$$\mathcal A=\int_2^4f(x)\,dx=2\times2+8(1-e^{-2})-32\left[\frac{e^{x-4}}x\right]_2^4=12-8e^{-2}-32\left(\frac14-\frac{e^{-2}}2\right)$$
=> $\mathcal A=(4+8e^{-2})\,\text{cm}^2\approx5{,}08\,\text{cm}^2$
## Partie 2 · 1.a Calcul de $g(4)$ | 0.25
=> $g(4)=8\times2\times e^0-16=0$
## 1.b Autre écriture de $g$ | 0.5
$-(x-4)^2e^{x-4}+x^2(e^{x-4}-1)=\left(-x^2+8x-16+x^2\right)e^{x-4}-x^2=8(x-2)e^{x-4}-x^2$
=> $g(x)=-(x-4)^2e^{x-4}+x^2(e^{x-4}-1)$
## 1.c Signe de $g$ | 0.5
Si $2\le x\le4$, alors $x-4\le0$, donc $e^{x-4}\le1$ et $e^{x-4}-1\le0$.
=> $g(x)$ est la somme de deux termes négatifs ou nuls : $g(x)\le0$ sur $[2,4]$.
## 2.a Expression de $f(x)-x$ | 0.5
$f(x)-x=-(x-2)+\frac{8(x-2)^2}{x^2}e^{x-4}=\frac{x-2}{x^2}\left[8(x-2)e^{x-4}-x^2\right]$
=> $f(x)-x=\left(\frac{x-2}{x^2}\right)g(x)$
## 2.b Comparaison de $f(x)$ et $x$ | 0.25
=> Sur $[2,4]$ : $\frac{x-2}{x^2}\ge0$ et $g(x)\le0$, donc $f(x)\le x$.
## 3.a Encadrement de $u_n$ | 0.5
**Initialisation.** $u_0=3$ et $2\le3\le4$.
**Hérédité.** Si $2\le u_n\le4$, alors $f(2)\le f(u_n)\le f(4)$, car $f$ est croissante sur $[2,4]$. Or $f(2)=2$ et $f(4)=2+8\times\frac14=4$. Donc $2\le u_{n+1}\le4$.
=> Pour tout $n\in\mathbb N$ : $2\le u_n\le4$
## 3.b Monotonie et convergence | 0.5
$u_n\in[2,4]$, donc $u_{n+1}-u_n=f(u_n)-u_n\le0$ : la suite est décroissante.
=> $(u_n)$ est décroissante et minorée par 2, donc elle est convergente.
## 3.c Limite | 0.75
$f$ est continue sur $[2,4]$ et $f([2,4])=[2,4]$ : la limite $\ell$ vérifie $f(\ell)=\ell$, soit $\ell=2$ ou $g(\ell)=0$.
Sur $[2,4]$, $g(\ell)=0$ seulement si les deux termes de 1.b sont nuls, donc $\ell=4$.
Or $(u_n)$ est décroissante et $u_0=3$ : $\ell\le3$, donc $\ell\ne4$.
=> $\lim\limits_{n\to+\infty}u_n=2$
