# Exercice 1 · Suites numériques | 3
## 1.a Autre écriture de $u_{n+1}$ | 0.25
=> $4-\frac{6}{1+u_n}=\frac{4+4u_n-6}{1+u_n}=\frac{4u_n-2}{1+u_n}=u_{n+1}$
## 1.b Encadrement par récurrence | 0.5
**Initialisation.** $u_0=4$, donc $2\le u_0\le4$.
**Hérédité.** Supposons $2\le u_n\le4$. Alors $3\le1+u_n\le5$, donc $\frac65\le\frac{6}{1+u_n}\le2$ et $2\le4-\frac{6}{1+u_n}\le\frac{14}{5}\le4$.
=> Pour tout $n\in\mathbb N$ : $2\le u_n\le4$
## 2.a Différence de deux termes | 0.25
$$u_{n+1}-u_n=\frac{4u_n-2-u_n-u_n^2}{1+u_n}=\frac{-u_n^2+3u_n-2}{1+u_n}$$
et $(u_n-1)(2-u_n)=2u_n-u_n^2-2+u_n=-u_n^2+3u_n-2$.
=> $u_{n+1}-u_n=\frac{(u_n-1)(2-u_n)}{1+u_n}$
## 2.b Monotonie et convergence | 0.5
D’après 1.b : $u_n-1>0$, $1+u_n>0$ et $2-u_n\le0$, donc $u_{n+1}-u_n\le0$.
=> $(u_n)$ est décroissante et minorée par $2$ : elle converge.
## 3.a Suite géométrique | 0.5
? Calcule séparément $2-u_{n+1}$ et $1-u_{n+1}$ : le dénominateur $1+u_n$ se simplifie.
$2-u_{n+1}=\frac{2+2u_n-4u_n+2}{1+u_n}=\frac{2(2-u_n)}{1+u_n}$ et $1-u_{n+1}=\frac{1+u_n-4u_n+2}{1+u_n}=\frac{3(1-u_n)}{1+u_n}$.
=> $v_{n+1}=\frac{2(2-u_n)}{3(1-u_n)}=\frac23v_n$ : $(v_n)$ est géométrique de raison $\frac23$.
## 3.b Expression de $u_n$ | 0.5
$v_0=\frac{2-4}{1-4}=\frac23$, donc $v_n=\frac23\left(\frac23\right)^n=\left(\frac23\right)^{n+1}$.
$v_n=\frac{2-u_n}{1-u_n}=\frac{1+(1-u_n)}{1-u_n}=\frac{1}{1-u_n}+1$, donc $1-u_n=\frac{1}{v_n-1}$ et $u_n=1+\frac{1}{1-v_n}$.
=> $u_n=1+\frac{1}{1-\left(\frac23\right)^{n+1}}$
## 3.c Limite | 0.5
$-1<\frac23<1$, donc $\lim\limits_{n\to+\infty}\left(\frac23\right)^{n+1}=0$.
=> $\lim\limits_{n\to+\infty}u_n=1+\frac{1}{1-0}=2$
# Exercice 2 · Géométrie dans l’espace | 3
## 1 Équation du plan $(P)$ | 0.25
$M(x,y,z)\in(P)\iff\overrightarrow{AM}\cdot\vec n=0\iff2(x+1)-2y+(z+1)=0$.
=> $(P):\ 2x-2y+z+3=0$
## 2 Équation de la sphère $(S)$ | 0.25
$(x-2)^2+(y+1)^2+z^2=25$.
=> $(S):\ x^2+y^2+z^2-4x+2y-20=0$
## 3.a Distance de $\Omega$ à $(P)$ | 0.5
=> $d(\Omega,(P))=\frac{|2\times2-2\times(-1)+0+3|}{\sqrt{4+4+1}}=\frac93=3$
## 3.b Intersection de $(P)$ et $(S)$ | 0.5
$d=3<R=5$ : le plan coupe la sphère suivant un cercle $(\Gamma)$ de rayon $r=\sqrt{R^2-d^2}$.
=> $r=\sqrt{25-9}=4$
## 4.a Droite $(\Delta)$ | 0.5
$(\Delta)\perp(P)$, donc $\vec n(2,-2,1)$ dirige $(\Delta)$.
=> $(\Delta):\ \begin{cases}x=2+2t\\y=-1-2t\\z=t\end{cases}\quad(t\in\mathbb R)$
## 4.b Centre du cercle | 0.5
Le centre de $(\Gamma)$ est l’intersection de $(\Delta)$ et de $(P)$. Pour $t=-1$, on obtient le point $H(0,1,-1)$ de $(\Delta)$. Et $2\times0-2\times1-1+3=0$, donc $H\in(P)$.
=> $H(0,1,-1)$ est le centre de $(\Gamma)$.
## 4.c Médiatrice de $[AB]$ | 0.5
- Le milieu de $[AB]$ est $\left(\frac{-1+1}{2},\frac{0+2}{2},\frac{-1-1}{2}\right)=(0,1,-1)$ : c’est $H$, qui est sur $(\Delta)$.
- $\overrightarrow{AB}(2,2,0)$ et $\overrightarrow{AB}\cdot\vec n=4-4+0=0$, donc $(\Delta)\perp(AB)$.
=> $(\Delta)$ est perpendiculaire à $(AB)$ au milieu de $[AB]$ : c’est une médiatrice de $[AB]$.
# Exercice 3 · Nombres complexes | 4
## 1 Module et argument de $a$ | 0.5
$|a|=\sqrt3\times|1-i|=\sqrt3\times\sqrt2=\sqrt6$. De plus $a=\sqrt6\left(\frac{\sqrt2}{2}-\frac{\sqrt2}{2}i\right)$.
=> $|a|=\sqrt6$ et $\arg(a)\equiv-\frac\pi4\ [2\pi]$
## 2.a Quotient $\frac ba$ | 0.75
$$\frac ba=\frac{(2+\sqrt3+i)(1+i)}{\sqrt3(1-i)(1+i)}=\frac{(1+\sqrt3)+(3+\sqrt3)i}{2\sqrt3}=\frac{3+\sqrt3}{6}+\frac{1+\sqrt3}{2}\,i$$
On factorise par $\frac{3+\sqrt3}{3}$. Comme $\frac{3+\sqrt3}{3}\times\frac{\sqrt3}{2}=\frac{3\sqrt3+3}{6}=\frac{1+\sqrt3}{2}$ :
=> $\frac ba=\frac{3+\sqrt3}{3}\left(\frac12+\frac{\sqrt3}{2}i\right)=\frac{3+\sqrt3}{3}\,e^{i\frac\pi3}$
## 2.b Forme trigonométrique de $b$ | 0.75
$b=\frac ba\times a=\frac{3+\sqrt3}{3}e^{i\frac\pi3}\times\sqrt6e^{-i\frac\pi4}$. Le module est $\frac{(3+\sqrt3)\sqrt6}{3}=\sqrt6+\sqrt2$, et l’argument $\frac\pi3-\frac\pi4=\frac{\pi}{12}$.
=> $b=(\sqrt6+\sqrt2)\left(\cos\frac{\pi}{12}+i\sin\frac{\pi}{12}\right)$
$b^{24}=(\sqrt6+\sqrt2)^{24}e^{i\,24\times\frac{\pi}{12}}=(\sqrt6+\sqrt2)^{24}e^{2i\pi}=(\sqrt6+\sqrt2)^{24}$ : c’est un nombre réel.
## 3.a Écriture de la rotation | 0.5
$z'=e^{i\frac\pi6}z$ et $e^{i\frac\pi6}=\frac{\sqrt3}{2}+\frac12i$.
=> $z'=\frac12(\sqrt3+i)z$ et $\arg(a')\equiv\frac\pi6+\arg(a)\equiv\frac\pi6-\frac\pi4\equiv-\frac{\pi}{12}\ [2\pi]$
## 3.b Points $O$, $A''$ et $B$ alignés | 0.5
$a''=e^{i\frac\pi6}a'=e^{i\frac\pi6}\times\sqrt6e^{-i\frac{\pi}{12}}=\sqrt6e^{i\frac{\pi}{12}}$.
=> $\arg(a'')\equiv\arg(b)\equiv\frac{\pi}{12}\ [2\pi]$ : $O$, $A''$ et $B$ sont alignés.
## 3.c Affixe de $B'$ | 0.5
$b'=e^{i\frac\pi6}b=\frac{3+\sqrt3}{3}\sqrt6\,e^{i\left(\frac{\pi}{12}+\frac\pi6\right)}=\frac{3+\sqrt3}{3}\times\sqrt6e^{i\frac\pi4}$, et $\bar a=\sqrt6e^{i\frac\pi4}$.
=> $b'=\left(\frac{3+\sqrt3}{3}\right)\bar a$
## 3.d Triangle $OAB'$ | 0.5
$\left(\overrightarrow{OA},\overrightarrow{OB'}\right)\equiv\arg(b')-\arg(a)\equiv\frac\pi4+\frac\pi4\equiv\frac\pi2\ [2\pi]$.
=> Le triangle $OAB'$ est rectangle en $O$.
# Exercice 4 · Probabilités | 2
? Tirage simultané de 2 boules parmi 7 : $\mathrm{card}\,\Omega=C_7^2=21$.
## 1 Même numéro | 0.5
Deux boules « 1 » ou deux boules « 2 » :
=> $p(A)=\frac{C_4^2+C_2^2}{21}=\frac{6+1}{21}=\frac13$
## 2 Somme égale à 4 | 0.5
$4=1+3=2+2$ :
=> $p(B)=\frac{C_4^1\times C_1^1+C_2^2}{21}=\frac{4+1}{21}=\frac{5}{21}$
## 3 Intersection | 0.5
Même numéro **et** somme 4 : seulement les deux boules « 2 ».
=> $p(A\cap B)=\frac{C_2^2}{21}=\frac{1}{21}$
## 4 Indépendance | 0.5
$p(A)\times p(B)=\frac13\times\frac{5}{21}=\frac{5}{63}$ et $p(A\cap B)=\frac{1}{21}=\frac{3}{63}$.
=> $p(A\cap B)\ne p(A)\times p(B)$ : $A$ et $B$ ne sont pas indépendants.
# Problème · Fonctions et intégrales | 8
## I.1 Courbes de $u$ et $v$ | 0.5
@plot {"x":[-3,3],"y":[-2,4],"size":46,"f":[["exp(x)",[-3,1.386],"Cu",[1.3,2.9]],["x",[-2,3],"Cv",[2.2,1.7]]],"p":[[0,1,"1"]]}
## I.2 Signe de $e^x-x$ | 0.25
=> La courbe $(\mathcal C_u)$ est strictement au-dessus de $(\mathcal C_v)$ : $e^x>x$, donc $e^x-x>0$ pour tout $x\in\mathbb R$.
## I.3 Aire | 0.5
=> $\mathcal A=\int_0^1(e^x-x)\,dx=\left[e^x-\frac{x^2}{2}\right]_0^1=e-\frac12-1=e-\frac32$ unités d’aire
## II.1.a Ensemble de définition | 0.25
=> D’après I.2, $e^x-x>0$ pour tout réel $x$ : $f$ est définie sur $\mathbb R$.
## II.1.b Autre écriture de $f(x)$ | 0.5
$\ln(e^x-x)=\ln\left[e^x(1-xe^{-x})\right]=x+\ln(1-xe^{-x})$.
=> $f(x)=x+1-x-\ln(1-xe^{-x})=1-\ln(1-xe^{-x})$
## II.1.c Limite en $+\infty$ | 0.5
$\lim\limits_{x\to+\infty}xe^{-x}=\lim\limits_{x\to+\infty}\frac{x}{e^x}=0$, donc $\ln(1-xe^{-x})\to\ln1=0$.
=> $\lim\limits_{x\to+\infty}f(x)=1$ : la droite $y=1$ est asymptote horizontale à $(\mathcal C_f)$ au voisinage de $+\infty$.
## II.2.a Limite en $-\infty$ | 0.25
$\lim\limits_{x\to-\infty}(x+1)=-\infty$ et $\lim\limits_{x\to-\infty}(e^x-x)=+\infty$, donc $-\ln(e^x-x)\to-\infty$.
=> $\lim\limits_{x\to-\infty}f(x)=-\infty$
## II.2.b Écriture pour $x<0$ | 0.5
Pour $x<0$, $-x>0$ et $e^x-x=-x\left(1-\frac{e^x}{x}\right)=-x\left(1-\frac{1}{xe^{-x}}\right)$.
=> $f(x)=x+1-\ln(-x)-\ln\left(1-\frac{1}{xe^{-x}}\right)$
## II.2.c Branche parabolique | 0.75
$$\frac{f(x)}{x}=1+\frac1x+\frac{\ln(-x)}{-x}-\frac1x\ln\left(1-\frac{e^x}{x}\right)$$
En $-\infty$ : $\frac1x\to0$, $\frac{\ln(-x)}{-x}\to0$ (croissance comparée avec $t=-x$) et $\frac{e^x}{x}\to0$.
=> $\lim\limits_{x\to-\infty}\frac{f(x)}{x}=1$
$f(x)-x=1-\ln(-x)-\ln\left(1-\frac{e^x}{x}\right)\to-\infty$.
=> $(\mathcal C_f)$ admet une branche parabolique de direction la droite $y=x$ au voisinage de $-\infty$.
## II.3.a Dérivée | 0.5
=> $f'(x)=1-\frac{e^x-1}{e^x-x}=\frac{e^x-x-e^x+1}{e^x-x}=\frac{1-x}{e^x-x}$
## II.3.b Variations | 0.5
$e^x-x>0$, donc $f'(x)$ a le signe de $1-x$. Et $f(1)=2-\ln(e-1)\approx1{,}46$.
|~ $x$ | $-\infty$ | | $1$ | | $+\infty$ |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | _$-\infty$ | $\nearrow$ | ^$2-\ln(e-1)$ | $\searrow$ | _$1$ |
## II.3.c Solution de $f(x)=0$ | 0.75
$f$ est continue et strictement croissante sur $[-1,0]$. De plus $f(-1)=-\ln(e^{-1}+1)\approx-0{,}31<0$ et $f(0)=1>0$.
=> D’après le théorème des valeurs intermédiaires, $f(x)=0$ admet une solution unique dans $]-1,0[$.
## II.4.a Équation $f(x)=x$ | 0.5
=> La courbe $(\mathcal C_f)$ coupe la droite $y=x$ en deux points : $f(x)=x$ admet deux solutions $\alpha$ et $\beta$.
## II.4.b Relation entre $\alpha$ et $\beta$ | 0.5
$f(\alpha)=\alpha\iff1-\ln(e^\alpha-\alpha)=0\iff e^\alpha-\alpha=e$. De même $e^\beta-\beta=e$.
=> $e^\alpha-\alpha=e^\beta-\beta$, donc $e^\alpha-e^\beta=\alpha-\beta$
## II.5.a Fonction réciproque | 0.5
$g$ est continue et strictement croissante sur $I=]-\infty,1]$, donc elle admet une fonction réciproque définie sur $J=g(I)$.
=> $J=\left]\lim\limits_{x\to-\infty}f(x)\,;f(1)\right]=\left]-\infty\,;\,2-\ln(e-1)\right]$
## II.5.b Dérivée de $g^{-1}$ en 1 | 0.75
? Cherche d’abord l’antécédent de 1 : $g(0)=1$, donc $g^{-1}(1)=0$.
$g$ est dérivable en $0$ et $g'(0)=\frac{1-0}{e^0-0}=1\ne0$, donc $g^{-1}$ est dérivable en $1$.
=> $\left(g^{-1}\right)'(1)=\frac{1}{g'(0)}=1$
