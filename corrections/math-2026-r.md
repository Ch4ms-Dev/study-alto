# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.25
$\overrightarrow{OA}(1,1,1)$ et $\overrightarrow{OB}(2,0,1)$, donc
$$\overrightarrow{OA}\wedge\overrightarrow{OB}=(1\times1-1\times0)\,\vec i-(1\times1-1\times2)\,\vec j+(1\times0-1\times2)\,\vec k$$
=> $\overrightarrow{OA}\wedge\overrightarrow{OB}=\vec i+\vec j-2\vec k$
## 1.b Plans parallèles | 0.25
$\vec n(1,1,-2)$ est normal au plan $(OAB)$ d’après 1.a. Il est aussi normal à $(P):x+y-2z+12=0$ : ce sont les coefficients de $x$, $y$, $z$.
=> $(P)$ et $(OAB)$ ont un même vecteur normal, donc ils sont parallèles.
## 1.c Représentation paramétrique de $(OC)$ | 0.25
$\overrightarrow{OC}(-2,-2,4)=-2\,(1,1,-2)$ : le vecteur $(1,1,-2)$ dirige $(OC)$, et la droite passe par $O(0,0,0)$.
=> $(OC):\ \begin{cases}x=t\\y=t\\z=-2t\end{cases}\quad(t\in\mathbb R)$
## 1.d Droite orthogonale au plan | 0.5
$-2-2-2\times4+12=0$, donc $C\in(P)$.
$\overrightarrow{OC}=-2\,\vec n$ : le vecteur directeur de $(OC)$ est colinéaire au vecteur normal de $(P)$.
=> $(OC)\perp(P)$ au point $C$.
## 2.a Position de $\Omega$ | 0.5
$(S)$ est tangente à $(P)$ en $C$, donc $(\Omega C)\perp(P)$. Or $(OC)$ est aussi perpendiculaire à $(P)$ et passe par $C$. Il existe une seule droite passant par $C$ et perpendiculaire à $(P)$, donc $\Omega\in(OC)$.
D’après 1.c, il existe $t$ tel que $a=t$, $b=t$ et $c=-2t$.
=> $a=b$ et $c=-2a$
## 2.b Distance $O\Omega$ | 0.25
=> $O\Omega=\sqrt{a^2+a^2+(-2a)^2}=\sqrt{6a^2}=|a|\sqrt6$
## 2.c Distance de $\Omega$ à $(P)$ | 0.25
$$d(\Omega,(P))=\frac{|a+a-2(-2a)+12|}{\sqrt{1+1+4}}=\frac{|6a+12|}{\sqrt6}=\frac{6\,|a+2|}{\sqrt6}$$
=> $d(\Omega,(P))=|a+2|\sqrt6$
## 2.d Centre et rayon | 0.75
$(S)$ est tangente à $(P)$ en $C$ : $R=\Omega C=d(\Omega,(P))=|a+2|\sqrt6$.
$(OAB)$ coupe $(S)$ suivant le cercle de centre $O$ et de rayon $r=4\sqrt3$ : $R^2=\Omega O^2+r^2$, donc $\Omega C^2-\Omega O^2=(4\sqrt3)^2=48$.
$$6(a+2)^2-6a^2=48\iff 24a+24=48\iff a=1$$
=> $\Omega(1,1,-2)$ et $R=3\sqrt6$
# Exercice 2 · Nombres complexes | 3,5
## 1.a Calcul d’un quotient | 0.5
? Pour enlever un complexe du dénominateur, multiplie en haut et en bas par son conjugué.
$$\frac{a-c}{a}=\frac{-\sqrt3+i}{\sqrt3+i}=\frac{(-\sqrt3+i)(\sqrt3-i)}{(\sqrt3)^2+1^2}=\frac{-3+\sqrt3i+\sqrt3i+1}{4}=\frac{-2+2\sqrt3\,i}{4}$$
=> $\frac{a-c}{a}=-\frac12+i\frac{\sqrt3}{2}$
## 1.b Forme trigonométrique | 0.25
Le module est $\sqrt{\frac14+\frac34}=1$.
=> $-\frac12+i\frac{\sqrt3}{2}=\cos\frac{2\pi}{3}+i\sin\frac{2\pi}{3}=e^{i\frac{2\pi}{3}}$
## 2.a Nature de $R$ | 0.5
$z'-a=e^{i\frac{2\pi}{3}}(z-a)$ : c’est l’écriture complexe d’une rotation.
=> $R$ est la rotation de centre $A$ et d’angle $\frac{2\pi}{3}$.
## 2.b Image de $O$ | 0.5
L’image de $O$ a pour affixe $e^{i\frac{2\pi}{3}}(0-a)+a$. D’après 1, $e^{i\frac{2\pi}{3}}=\frac{a-c}{a}$, donc
$$z'=-\frac{a-c}{a}\times a+a=-(a-c)+a=c$$
=> $R(O)=C$
## 3.a Affixe de $D$ | 0.5
$b-a=(\sqrt3-i)-(\sqrt3+i)=-2i$, donc
$$d=\left(-\frac12+i\frac{\sqrt3}{2}\right)(-2i)+\sqrt3+i=i+\sqrt3+\sqrt3+i=2\sqrt3+2i$$
Donc $d=2(\sqrt3+i)=2a$, soit $\overrightarrow{OD}=2\,\overrightarrow{OA}$.
=> $d=2\sqrt3+2i$ et les points $A$, $D$, $O$ sont alignés.
## 3.b Un quotient | 0.5
$c-b=2\sqrt3-\sqrt3+i=\sqrt3+i=a$ et $d=2a$.
=> $\frac{c-b}{d}=\frac{a}{2a}=\frac12$
## 3.c Égalité de longueurs | 0.25
Une rotation conserve les distances, avec $R(O)=C$ et $R(B)=D$, donc $OB=CD$. Par le calcul : $OB=|\sqrt3-i|=2$ et $DC=|c-d|=|-2i|=2$.
=> $OB=DC$
## 3.d Nature de $OBCD$ | 0.5
D’après 3.b, $\overrightarrow{BC}=\frac12\,\overrightarrow{OD}$ : les côtés $(BC)$ et $(OD)$ sont parallèles et n’ont pas la même longueur, donc $OBCD$ est un trapèze. Les deux autres côtés vérifient $OB=DC$.
=> $OBCD$ est un trapèze isocèle.
# Exercice 3 · Probabilités | 2,5
? Tirage successif sans remise : l’ordre compte, sans répétition. On utilise des arrangements : $\mathrm{card}\,\Omega=A_6^2=6\times5=30$.
## 1.a Deux boules de même couleur | 0.5
Deux blanches ou deux noires :
=> $p(A)=\frac{A_4^2+A_2^2}{30}=\frac{12+2}{30}=\frac{14}{30}=\frac{7}{15}$
## 1.b Somme égale à 2 | 0.5
La somme vaut 2 seulement avec deux boules numérotées 1. Il y en a 3 : deux blanches et une noire.
=> $p(B)=\frac{A_3^2}{30}=\frac{6}{30}=\frac15$
## 2 Probabilité conditionnelle | 0.5
$A\cap B$ : deux boules de même couleur portant 1. Il y a une seule noire numérotée 1, donc ce sont les deux blanches numérotées 1 : $p(A\cap B)=\frac{A_2^2}{30}=\frac{2}{30}=\frac{1}{15}$.
=> $p(B/A)=\frac{p(A\cap B)}{p(A)}=\frac{1/15}{7/15}=\frac17$
## 3.a Loi de $X$ | 0.75
$X=0$ : deux boules numérotées 0, parmi 3 : $p(X=0)=\frac{A_3^2}{30}=\frac15$. $X=2$ : $p(X=2)=p(B)=\frac15$.
$X=1$ : un 0 et un 1, dans deux ordres possibles : $p(X=1)=\frac{2\times3\times3}{30}=\frac{18}{30}=\frac35$.
| $x_i$ | $0$ | $1$ | $2$ |
| $p(X=x_i)$ | $\frac15$ | $\frac35$ | $\frac15$ |
! Dans un tirage successif, « un 0 et un 1 » se produit dans deux ordres : n’oublie pas le facteur 2.
## 3.b Espérance | 0.25
=> $E(X)=0\times\frac15+1\times\frac35+2\times\frac15=1$
# Problème · Partie I | 1,5
## 1.a Équation $g(x)=0$ | 0.25
$g(x)=0\iff e^{2x}=1\iff2x=0\iff x=0$.
=> $S=\{0\}$
## 1.b Signe de $g$ | 0.5
La fonction exponentielle est strictement croissante. Si $x<0$, alors $e^{2x}<e^0=1$, donc $g(x)<0$. Si $x>0$, alors $e^{2x}>1$, donc $g(x)>0$.
## 2 Une intégrale | 0.75
? Avec une valeur absolue, coupe l’intégrale là où la fonction change de signe, ici en $0$.
$$\int_{-\ln2}^{0}(1-e^{2x})\,dx=\left[x-\frac{e^{2x}}{2}\right]_{-\ln2}^{0}=-\frac12-\left(-\ln2-\frac18\right)=\ln2-\frac38$$
$$\int_0^{\ln2}(e^{2x}-1)\,dx=\left[\frac{e^{2x}}{2}-x\right]_0^{\ln2}=(2-\ln2)-\frac12=\frac32-\ln2$$
On a utilisé $e^{2\ln2}=4$ et $e^{-2\ln2}=\frac14$.
=> $\int_{-\ln2}^{\ln2}|g(x)|\,dx=\ln2-\frac38+\frac32-\ln2=\frac98$
# Problème · Partie II | 7,75
## 1 Ensemble de définition | 0.25
Pour tout réel $x$, $e^{-2x}>0$, donc $1+e^{-2x}>0$ et son logarithme existe.
=> $D_f=\mathbb R$
## 2.a Parité | 0.5
$\mathbb R$ est symétrique par rapport à $0$, et
$$f(-x)=-x-\ln2+\ln(1+e^{2x})=-x-\ln2+\ln\left[e^{2x}(e^{-2x}+1)\right]=-x-\ln2+2x+\ln(1+e^{-2x})$$
=> $f(-x)=x-\ln2+\ln(1+e^{-2x})=f(x)$ : $f$ est paire.
## 2.b Limites | 0.5
$\lim\limits_{x\to+\infty}e^{-2x}=0$, donc $\lim\limits_{x\to+\infty}\ln(1+e^{-2x})=\ln1=0$, et $\lim\limits_{x\to+\infty}(x-\ln2)=+\infty$. Donc $\lim\limits_{x\to+\infty}f(x)=+\infty$.
$f$ est paire : $\lim\limits_{x\to-\infty}f(x)=\lim\limits_{x\to+\infty}f(-x)=\lim\limits_{x\to+\infty}f(x)$.
=> $\lim\limits_{x\to+\infty}f(x)=\lim\limits_{x\to-\infty}f(x)=+\infty$
## 3.a Asymptote en $+\infty$ | 0.5
=> $\lim\limits_{x\to+\infty}\left[f(x)-(x-\ln2)\right]=\lim\limits_{x\to+\infty}\ln(1+e^{-2x})=0$ : $(\Delta)$ est asymptote oblique au voisinage de $+\infty$.
## 3.b Asymptote en $-\infty$ | 0.5
$f$ est paire, donc $f(x)-(-x-\ln2)=f(-x)-\left[(-x)-\ln2\right]$. Quand $x\to-\infty$, on pose $t=-x\to+\infty$ :
=> $\lim\limits_{x\to-\infty}\left[f(x)-(-x-\ln2)\right]=\lim\limits_{t\to+\infty}\left[f(t)-(t-\ln2)\right]=0$ : $(\Delta')$ est asymptote oblique au voisinage de $-\infty$.
## 4.a Dérivée | 0.75
$f$ est dérivable sur $\mathbb R$ et $\left(\ln u\right)'=\frac{u'}{u}$ :
$$f'(x)=1+\frac{-2e^{-2x}}{1+e^{-2x}}=\frac{1-e^{-2x}}{1+e^{-2x}}=\frac{e^{2x}(1-e^{-2x})}{e^{2x}(1+e^{-2x})}=\frac{e^{2x}-1}{e^{2x}+1}$$
=> $f'(x)=\frac{g(x)}{1+e^{2x}}$
## 4.b Variations | 0.5
$1+e^{2x}>0$, donc $f'(x)$ a le signe de $g(x)$ : strictement négatif sur $]-\infty,0[$, nul en $0$, strictement positif sur $]0,+\infty[$. De plus $f(0)=-\ln2+\ln2=0$.
|~ $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| $f'(x)$ | | $-$ | $0$ | $+$ | |
| $f(x)$ | ^$+\infty$ | $\searrow$ | _$0$ | $\nearrow$ | ^$+\infty$ |
## 5.a Équation $f(x)=x$ | 0.5
$f(x)=x\iff\ln(1+e^{-2x})=\ln2\iff e^{-2x}=1\iff x=0$.
=> $S=\{0\}$
## 5.b Inégalité $f(x)\le x$ | 0.5
Si $x\ge0$, alors $e^{-2x}\le1$, donc $1+e^{-2x}\le2$ et $\ln(1+e^{-2x})\le\ln2$. Ainsi $f(x)-x=\ln(1+e^{-2x})-\ln2\le0$.
=> Pour tout $x\in[0,+\infty[$ : $f(x)\le x$
## 5.c Position de $(\mathscr C_f)$ et $(\Delta)$ | 0.5
$f(x)-(x-\ln2)=\ln(1+e^{-2x})$ et $1+e^{-2x}>1$, donc cette différence est strictement positive.
=> Sur $[0,+\infty[$, $(\mathscr C_f)$ est strictement au-dessus de $(\Delta)$.
## 5.d Encadrement | 0.5
Pour $x\ge0$ : d’après 5.c, $f(x)-(x-\ln2)\ge0$. D’après 5.b, $f(x)\le x$, donc $f(x)-(x-\ln2)\le\ln2$.
=> $0\le f(x)-(x-\ln2)\le\ln2$
## 6.a Construction | 0.5
$f$ est paire : on complète la courbe par symétrie par rapport à l’axe des ordonnées. $(\Delta')$ est la symétrique de $(\Delta)$. En $0$, la tangente est horizontale car $f'(0)=0$.
@plot {"x":[-3,3],"y":[-1,2.5],"size":58,"f":[["x-log(2)+log(1+exp(-2*x))",[-3,3],"Cf",[-2.35,2.0]],["x-log(2)",[-0.3,3],"Δ",[1.0,0.05]],["-x-log(2)",[-3,0.3],"Δ′",[-1.35,0.1]]]}
## 6.b Encadrement de l’aire | 0.5
Sur $[0,1]$, $(\mathscr C_f)$ est au-dessus de $(\Delta)$, donc $\mathcal A=\int_0^1\left[f(x)-(x-\ln2)\right]dx$.
On intègre l’encadrement de 5.d entre $0$ et $1$ : $\int_0^10\,dx\le\mathcal A\le\int_0^1\ln2\,dx$.
=> $0\le\mathcal A\le\ln2$
## 7.a Fonction réciproque | 0.5
$\varphi$ est continue et strictement croissante sur $[0,+\infty[$. Elle admet une fonction réciproque définie sur $J=\varphi([0,+\infty[)=\left[f(0),\lim\limits_{x\to+\infty}f(x)\right[$.
=> $J=[0,+\infty[$
## 7.b Une valeur de $\varphi^{-1}$ | 0.25
$\varphi(\ln2)=\ln2-\ln2+\ln(1+e^{-2\ln2})=\ln\left(1+\frac14\right)=\ln\frac54$, avec $\ln2\ge0$.
=> $\varphi^{-1}\left(\ln\frac54\right)=\ln2$
## 7.c Dérivabilité de $\varphi^{-1}$ | 0.5
$\varphi$ est dérivable en $\ln2$ et $\varphi'(\ln2)=\frac{e^{2\ln2}-1}{e^{2\ln2}+1}=\frac{4-1}{4+1}=\frac35\neq0$. Donc $\varphi^{-1}$ est dérivable en $\varphi(\ln2)=\ln\frac54$ et
=> $\left(\varphi^{-1}\right)'\left(\ln\frac54\right)=\frac{1}{\varphi'(\ln2)}=\frac53$
# Problème · Partie III | 1,75
## 1 Encadrement par récurrence | 0.5
**Initialisation.** $u_0=\ln2$, donc $0\le u_0\le\ln2$.
**Hérédité.** Supposons $0\le u_n\le\ln2$. $f$ est croissante sur $[0,+\infty[$, donc $f(0)\le f(u_n)\le f(\ln2)$, soit $0\le u_{n+1}\le\ln\frac54$. Or $\ln\frac54\le\ln2$.
=> Pour tout $n\in\mathbb N$ : $0\le u_n\le\ln2$
## 2 Monotonie | 0.5
$u_n\in[0,+\infty[$, donc d’après II.5.b : $u_{n+1}=f(u_n)\le u_n$.
=> $(u_n)$ est décroissante.
## 3 Convergence et limite | 0.75
$(u_n)$ est décroissante et minorée par $0$, donc elle converge vers un réel $\ell\in[0,\ln2]$.
$f$ est continue sur $[0,\ln2]$, $f([0,\ln2])\subset[0,\ln2]$ et $u_{n+1}=f(u_n)$, donc $f(\ell)=\ell$. D’après II.5.a, l’unique solution est $0$.
=> $\lim\limits_{n\to+\infty}u_n=0$
