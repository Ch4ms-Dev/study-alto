# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.75
$\overrightarrow{AB}(-1\,;-1\,;2)$ et $\overrightarrow{AC}(0\,;-1\,;1)$.
$$\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}-1&-1\\2&1\end{vmatrix}\vec i-\begin{vmatrix}-1&0\\2&1\end{vmatrix}\vec j+\begin{vmatrix}-1&0\\-1&-1\end{vmatrix}\vec k$$
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec i+\vec j+\vec k$
## 1.b Équation du plan $(ABC)$ | 0.5
$\overrightarrow{AB}\wedge\overrightarrow{AC}$ est normal au plan : l’équation est $x+y+z+d=0$. Avec $A(1\,;-1\,;-1)$ : $1-1-1+d=0$, donc $d=1$.
=> $(ABC)$ : $x+y+z+1=0$
## 2 Centre et rayon de la sphère | 0.75
$$x^2-4x+y^2+2y+z^2-2z+1=0\iff(x-2)^2+(y+1)^2+(z-1)^2=4+1+1-1=5$$
=> $(S)$ a pour centre $\Omega(2\,;-1\,;1)$ et pour rayon $R=\sqrt5$.
## 3.a Distance du centre au plan | 0.5
=> $d(\Omega,(ABC))=\frac{|2-1+1+1|}{\sqrt{1^2+1^2+1^2}}=\frac{3}{\sqrt3}=\sqrt3$
## 3.b Intersection | 0.5
=> $d=\sqrt3<R=\sqrt5$, donc le plan $(ABC)$ coupe la sphère $(S)$ selon un cercle $(\Gamma)$.
# Exercice 2 · Nombres complexes | 3
## 1 Équation $z^2-2z+4=0$ | 0.75
$\Delta=4-16=-12=(2i\sqrt3)^2$.
=> $z_1=1-i\sqrt3$ et $z_2=1+i\sqrt3$
## 2.a Relation entre $a$, $c$ et $d$ | 0.5
$a-d=1-i\sqrt3+2-2\sqrt3=3-2\sqrt3-i\sqrt3$.
$-\sqrt3\,(c-d)=-\sqrt3\,(\sqrt3+i+2-2\sqrt3)=-\sqrt3\,(2-\sqrt3+i)=3-2\sqrt3-i\sqrt3$.
=> $a-d=-\sqrt3\,(c-d)$
## 2.b Alignement | 0.25
=> $\overrightarrow{DA}=-\sqrt3\,\overrightarrow{DC}$ : les vecteurs sont colinéaires, donc $A$, $C$ et $D$ sont alignés.
## 3 Écriture de la rotation $R$ | 0.5
$z'=e^{-i\frac\pi3}z=\left(\frac12-i\frac{\sqrt3}2\right)z=\frac12(1-i\sqrt3)\,z$
=> $z'=\frac12az$
## 4.a Égalité $h=ip$ | 0.5
$h=\frac12ab=\frac12(1-i\sqrt3)(2+2i)=(1-i\sqrt3)(1+i)=(1+\sqrt3)+i(1-\sqrt3)$
$p=a-c=(1-\sqrt3)-i(1+\sqrt3)$, donc $ip=(1+\sqrt3)+i(1-\sqrt3)$.
=> $h=ip$
## 4.b Nature du triangle $OHP$ | 0.5
$\frac hp=i$, donc $\frac{OH}{OP}=|i|=1$ et $\left(\overrightarrow{OP},\overrightarrow{OH}\right)\equiv\arg(i)\equiv\frac\pi2\ [2\pi]$.
=> Le triangle $OHP$ est rectangle et isocèle en $O$.
# Exercice 3 · Calcul des probabilités | 3
## 1 $p(A)$ et $p(B)$ | 2
Tirage simultané de 3 boules parmi 10 : $\operatorname{card}\Omega=C_{10}^3=120$ tirages équiprobables.
- $A$ : 3 vertes parmi 3, donc $C_3^3=1$ tirage.
- $B$ : 3 vertes ou 3 rouges, donc $C_3^3+C_6^3=1+20=21$ tirages. Il n’y a qu’une boule noire.
=> $p(A)=\frac{1}{120}$ et $p(B)=\frac{21}{120}=\frac{7}{40}$
## 2 $p(C)$ | 1
? « Au moins deux de même couleur » : passe par l’événement contraire, « trois couleurs différentes ».
$p(\overline C)=\frac{C_3^1\times C_6^1\times C_1^1}{120}=\frac{18}{120}=\frac{3}{20}$
=> $p(C)=1-\frac{3}{20}=\frac{17}{20}$
# Problème · Étude d’une fonction et suite | 11
## Partie 1 · 1 Limite en $0^+$ | 0.5
$\lim\limits_{x\to0^+}\ln x=-\infty$, donc $-\ln x\to+\infty$ et $\frac12(\ln x)^2\to+\infty$.
=> $\lim\limits_{x\to0^+}f(x)=+\infty$ : la droite $x=0$ est asymptote verticale à $(C)$.
## 2.a Autre écriture de $f$ | 0.25
=> $x+\frac12+\left(\frac12\ln x-1\right)\ln x=x+\frac12+\frac12(\ln x)^2-\ln x=f(x)$
## 2.b Limite en $+\infty$ | 0.5
$\ln x\to+\infty$, donc $\left(\frac12\ln x-1\right)\ln x\to+\infty$, et $x+\frac12\to+\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$
## 2.c Limite de $\frac{(\ln x)^2}{x}$ | 0.5
$\ln\sqrt x=\frac12\ln x$, donc $4\left(\frac{\ln\sqrt x}{\sqrt x}\right)^2=4\times\frac{\frac14(\ln x)^2}{x}=\frac{(\ln x)^2}{x}$.
On pose $t=\sqrt x\to+\infty$ : $\frac{\ln t}{t}\to0$.
=> $\lim\limits_{x\to+\infty}\frac{(\ln x)^2}{x}=0$
## 2.d Branche infinie | 0.75
$$\frac{f(x)}{x}=1+\frac{1}{2x}-\frac{\ln x}{x}+\frac12\times\frac{(\ln x)^2}{x}\to1$$
$$f(x)-x=\frac12+\left(\frac12\ln x-1\right)\ln x\to+\infty$$
=> $(C)$ admet en $+\infty$ une branche parabolique de direction asymptotique la droite $(\Delta)$ d’équation $y=x$.
## 3.a Signe de $(x-1)+\ln x$ | 0.5
- Si $0<x\le1$ : $x-1\le0$ et $\ln x\le0$.
- Si $x\ge1$ : $x-1\ge0$ et $\ln x\ge0$.
=> $(x-1)+\ln x\le0$ sur $]0,1]$ et $(x-1)+\ln x\ge0$ sur $[1,+\infty[$
## 3.b Dérivée | 1
$$f'(x)=1-\frac1x+\frac12\times2\times\frac1x\ln x=1-\frac1x+\frac{\ln x}{x}$$
=> $f'(x)=\frac{x-1+\ln x}{x}$
## 3.c Tableau de variations | 0.5
$x>0$, donc $f'(x)$ a le signe de $x-1+\ln x$. De plus $f(1)=1+\frac12=\frac32$.
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $f'(x)$ | // | $-$ | $0$ | $+$ | |
| $f(x)$ | //^$+\infty$ | $\searrow$ | _$\frac32$ | $\nearrow$ | ^$+\infty$ |
## 4.a Dérivée seconde | 0.5
$f'(x)=1+\frac{\ln x-1}{x}$, donc $f''(x)=\frac{\frac1x\times x-(\ln x-1)}{x^2}$.
=> $f''(x)=\frac{2-\ln x}{x^2}$
## 4.b Point d’inflexion | 0.5
$f''(x)=0\iff\ln x=2\iff x=e^2$. $f''$ est positive avant $e^2$ et négative après : elle s’annule en changeant de signe.
$f(e^2)=e^2+\frac12-2+\frac12\times4=e^2+\frac12$.
=> $(C)$ admet un point d’inflexion de coordonnées $\left(e^2\,;\,e^2+\frac12\right)$.
## 5.a Position de $(C)$ et $(\Delta)$ | 0.5
$f(x)-x=\frac12-\ln x+\frac12(\ln x)^2=\frac12\left((\ln x)^2-2\ln x+1\right)$
=> $f(x)-x=\frac12(\ln x-1)^2\ge0$ : $(C)$ est au-dessus de $(\Delta)$ et la touche au point $(e\,;e)$.
## 5.b Courbe | 1
@plot {"x":[-0.5,9],"y":[-0.5,9],"size":38,"f":[["x+0.5-log(x)+0.5*log(x)*log(x)",[0.03,9],"C",[8.0,8.95]],["x",[-0.5,9],"Δ",[8.45,7.9]]],"p":[[1,1.5,""],[2.718,2.718,"e"],[7.389,7.889,"I"]]}
La tangente est horizontale au point $\left(1\,;\frac32\right)$. $(C)$ est tangente à $(\Delta)$ au point d’abscisse $e$. $I$ est le point d’inflexion.
## 6.a Primitive de $\ln$ | 0.5
=> $H'(x)=\ln x+x\times\frac1x-1=\ln x$ : $H$ est une primitive de $h$ sur $]0,+\infty[$.
## 6.b Intégration par parties | 0.75
On pose $u(x)=(\ln x)^2$ et $v'(x)=1$ : $u'(x)=\frac{2\ln x}{x}$ et $v(x)=x$.
$$\int_1^e(\ln x)^2dx=\left[x(\ln x)^2\right]_1^e-2\int_1^e\ln x\,dx=e-2\left[x\ln x-x\right]_1^e=e-2\times1$$
=> $\int_1^e(\ln x)^2dx=e-2$
## 6.c Aire | 0.5
$(C)$ est au-dessus de $(\Delta)$ et l’unité d’aire vaut $1\,\text{cm}^2$ :
$$\mathcal A=\int_1^e(f(x)-x)\,dx=\int_1^e\left(\frac12-\ln x+\frac12(\ln x)^2\right)dx=\frac{e-1}2-1+\frac{e-2}2$$
=> $\mathcal A=\left(e-\frac52\right)\text{cm}^2\approx0{,}22\,\text{cm}^2$
## Partie 2 · 1.a Encadrement de $u_n$ | 0.5
**Initialisation.** $u_0=1$ et $1\le1\le e$.
**Hérédité.** Si $1\le u_n\le e$, alors $f(1)\le f(u_n)\le f(e)$, car $f$ est croissante sur $[1,+\infty[$. Or $f(1)=\frac32\ge1$ et $f(e)=e$. Donc $1\le u_{n+1}\le e$.
=> Pour tout $n\in\mathbb N$ : $1\le u_n\le e$
## 1.b Monotonie | 0.5
=> $u_{n+1}-u_n=f(u_n)-u_n=\frac12(\ln u_n-1)^2\ge0$ : la suite $(u_n)$ est croissante.
## 1.c Convergence | 0.5
=> $(u_n)$ est croissante et majorée par $e$, donc elle est convergente.
## 2 Limite | 0.75
$f$ est continue sur $[1,e]$, $f([1,e])=\left[\frac32,e\right]\subset[1,e]$, $u_0\in[1,e]$ et $(u_n)$ converge : sa limite $\ell$ vérifie $f(\ell)=\ell$.
$f(\ell)=\ell\iff\frac12(\ln\ell-1)^2=0\iff\ln\ell=1$
=> $\lim\limits_{n\to+\infty}u_n=e$
