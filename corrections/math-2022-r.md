# Exercice 1 · Suites numériques | 2.5
## 1.a Minoration | 0.5
**Initialisation.** $u_0=2>1$.
**Hérédité.** $u_{n+1}-1=\frac{\sqrt2}2u_n+\frac{2-\sqrt2}2-1=\frac{\sqrt2}2(u_n-1)$. Si $u_n>1$, alors $u_{n+1}-1>0$.
=> Pour tout $n\in\mathbb N$ : $u_n>1$
## 1.b Monotonie et convergence | 0.75
$$u_{n+1}-u_n=\frac{\sqrt2-2}{2}u_n+\frac{2-\sqrt2}2=\frac{\sqrt2-2}2(u_n-1)$$
$\sqrt2-2<0$ et $u_n-1>0$, donc $u_{n+1}-u_n<0$.
=> $(u_n)$ est décroissante et minorée par $1$ : elle converge.
## 2.a Suite $(v_n)$ | 0.5
=> $v_{n+1}=u_{n+1}-1=\frac{\sqrt2}2(u_n-1)=\frac{\sqrt2}2v_n$ : $(v_n)$ est géométrique de raison $\frac{\sqrt2}2$ et de premier terme $v_0=1$.
## 2.b Expression et limite de $u_n$ | 0.5
$0<\frac{\sqrt2}2<1$, donc $\left(\frac{\sqrt2}2\right)^n\to0$.
=> $u_n=1+\left(\frac{\sqrt2}2\right)^n$ et $\lim\limits_{n\to+\infty}u_n=1$
## 2.c Somme $S$ | 0.25
La somme compte 2022 termes, et $u_n=1+v_n$.
=> $S=2022+\frac{1-\left(\frac{\sqrt2}2\right)^{2022}}{1-\frac{\sqrt2}2}=2022+(2+\sqrt2)\left(1-\frac{1}{2^{1011}}\right)$
# Exercice 2 · Géométrie dans l’espace | 3
## 1.a Distance $\Omega A$ | 0.25
=> $\overrightarrow{\Omega A}(-2,-1,2)$, donc $\Omega A=\sqrt{4+1+4}=3$
## 1.b Droites perpendiculaires | 0.5
=> $\overrightarrow{\Omega A}\cdot\vec u=-4+2+2=0$, et $A$ appartient aux deux droites : $(\Delta)\perp(\Omega A)$.
## 1.c Position de $(\Delta)$ et de $(S)$ | 0.25
=> $d(\Omega,(\Delta))=\Omega A=3=R$ : $(\Delta)$ est tangente à $(S)$ au point $A$.
## 2 Points $M_a$ | 0.5
=> $\overrightarrow{AM_a}(2a-4,\,4-2a,\,a-2)=(a-2)\,\vec u$ : $\overrightarrow{AM_a}$ et $\vec u$ sont colinéaires, donc $M_a\in(\Delta)$ pour tout $a\in\mathbb R$.
## 3.a Équation de $(P_a)$ | 0.5
$(P_a)\perp(\Delta)$, donc $\vec u(2,-2,1)$ est normal à $(P_a)$ : $2x-2y+z+d=0$. Avec $M_a$ : $2(2a-3)-2(3-2a)+(a-1)+d=0$, donc $d=-9a+13$.
=> $(P_a):2x-2y+z-9a+13=0$
## 3.b Distance de $\Omega$ à $(P_a)$ | 0.5
=> $d(\Omega,(P_a))=\frac{|6-0-1-9a+13|}{\sqrt{4+4+1}}=\frac{|18-9a|}{3}=|3a-6|$
## 3.c Plans tangents | 0.5
$(P_a)$ est tangent à $(S)$ si et seulement si $|3a-6|=3\iff3a-6=3$ ou $3a-6=-3$.
=> $a=3$ ou $a=1$
# Exercice 3 · Nombres complexes | 3
## 1 Milieu $D$ | 0.25
=> $Z_D=\frac{Z_A+Z_C}2=\frac{6+2i}2=3+i$
## 2 Homothétie | 0.5
$Z_E-Z_A=\frac12(Z_B-Z_A)$.
=> $Z_E=\frac{Z_A+Z_B}2=\frac{2}{2}=1$
## 3 Image de $B$ par $R$ | 0.5
$z'-Z_C=e^{-i\frac\pi2}(Z_B-Z_C)=-i(-4-2i)=-2+4i$.
=> $z'=5-3i-2+4i=3+i=Z_D$ : l’image de $B$ par $R$ est $D$.
## 4.a Vérification | 0.25
$$\frac{Z_D-Z_A}{Z_F-Z_A}\times\frac{Z_F-Z_E}{Z_D-Z_E}=\frac{(2-4i)(-2+i)}{(-2-4i)(2+i)}=\frac{10i}{-10i}$$
=> Le produit vaut $-1$.
## 4.b Somme d’angles | 0.5
On prend les arguments : $\arg\left(\frac{Z_D-Z_A}{Z_F-Z_A}\right)+\arg\left(\frac{Z_F-Z_E}{Z_D-Z_E}\right)\equiv\arg(-1)\ [2\pi]$.
=> $\left(\overrightarrow{AF},\overrightarrow{AD}\right)+\left(\overrightarrow{ED},\overrightarrow{EF}\right)\equiv\pi\ [2\pi]$
## 4.c Triangle $AEF$ | 0.5
$$\frac{Z_E-Z_F}{Z_A-Z_F}=\frac{2-i}{2+4i}=\frac{(2-i)(2-4i)}{20}=-\frac12i=\frac12\left(\cos\left(-\frac\pi2\right)+i\sin\left(-\frac\pi2\right)\right)$$
=> $\left(\overrightarrow{FA},\overrightarrow{FE}\right)\equiv-\frac\pi2\ [2\pi]$ : le triangle $AEF$ est rectangle en $F$.
## 4.d Points cocycliques | 0.5
D’après 4.b, les angles en $A$ et en $E$ du quadrilatère $AFED$ sont supplémentaires : $A$, $D$, $E$ et $F$ sont sur un même cercle. Le triangle $AEF$ est rectangle en $F$, donc son cercle circonscrit a pour diamètre $[AE]$.
=> $A$, $D$, $E$ et $F$ appartiennent au cercle de diamètre $[AE]$.
# Exercice 4 · Probabilités | 3
Tirage simultané de 3 boules parmi 12 : $\mathrm{card}\,\Omega=C_{12}^3=220$.
## 1.a Probabilités de $A$ et de $B$ | 0.75
=> $p(A)=\frac{C_4^2\times C_8^1}{220}=\frac{48}{220}=\frac{12}{55}$ et $p(B)=\frac{C_5^1\times C_7^2}{220}=\frac{105}{220}=\frac{21}{44}$
## 1.b Probabilité conditionnelle | 0.75
$A\cap B$ : deux rouges et une verte, donc $p(A\cap B)=\frac{C_4^2\times C_5^1}{220}=\frac{30}{220}$.
=> $p(A/B)=\frac{p(A\cap B)}{p(B)}=\frac{30}{105}=\frac27\ne p(A)$ : $A$ et $B$ ne sont pas indépendants.
## 2.a Loi de $X$ | 1
$p(X=0)=\frac{C_7^3}{220}=\frac{35}{220}$ ; $p(X=1)=p(B)=\frac{105}{220}$ ; $p(X=2)=\frac{C_5^2\times C_7^1}{220}=\frac{70}{220}$ ; $p(X=3)=\frac{C_5^3}{220}=\frac{10}{220}$.
| $x_i$ | $0$ | $1$ | $2$ | $3$ |
| $p(X=x_i)$ | $\frac7{44}$ | $\frac{21}{44}$ | $\frac{14}{44}$ | $\frac2{44}$ |
## 2.b Au moins deux boules vertes | 0.5
=> $p(X\ge2)=\frac{14}{44}+\frac2{44}=\frac{16}{44}=\frac4{11}$
# Problème · Fonction et intégrale | 8.5
## 1 Limite et branche infinie | 0.75
$x^4\to+\infty$ et $(\ln x-1)^2\to+\infty$, donc $\lim\limits_{x\to+\infty}f(x)=+\infty$. De plus $\frac{f(x)}x=x^3(\ln x-1)^2\to+\infty$.
=> $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## 2.a Continuité à droite en 0 | 0.5
=> $f(x)=\left(x^2\ln x-x^2\right)^2\to0=f(0)$ quand $x\to0^+$, car $x^2\ln x\to0$ : $f$ est continue à droite en $0$.
## 2.b Dérivabilité à droite en 0 | 0.5
$\frac{f(x)-f(0)}x=x^3(\ln x-1)^2=x\,(x\ln x-x)^2\to0$.
=> $f$ est dérivable à droite en $0$ et $f'_d(0)=0$ : $(C)$ admet une demi-tangente horizontale à l’origine.
## 3.a Dérivée | 0.75
$$f'(x)=4x^3(\ln x-1)^2+x^4\times\frac2x(\ln x-1)=2x^3(\ln x-1)\left[2(\ln x-1)+1\right]$$
=> $f'(x)=2x^3(\ln x-1)(2\ln x-1)$
## 3.b Tableau de variations | 0.5
$f'(x)=0\iff x=e$ ou $x=\sqrt e$ ; $f(\sqrt e)=e^2\times\frac14\approx1{,}8$ et $f(e)=0$.
|~ $x$ | $0$ | | $\sqrt e$ | | $e$ | | $+\infty$ |
| $f'(x)$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | _$0$ | $\nearrow$ | ^$\frac{e^2}4$ | $\searrow$ | _$0$ | $\nearrow$ | ^$+\infty$ |
## 4.a Signe de $f''$ | 0.5
$f''(x)=0\iff x=1$ ou $\ln x=\frac56$, soit $x=e^{\frac56}$.
|~ $x$ | $0$ | | $1$ | | $e^{\frac56}$ | | $+\infty$ |
| $f''(x)$ | // | $+$ | $0$ | $-$ | $0$ | $+$ | |
## 4.b Points d’inflexion | 0.5
=> $f''$ s’annule en changeant de signe en $1$ et en $e^{\frac56}$ : $(C)$ admet deux points d’inflexion d’abscisses $1$ et $e^{\frac56}$.
## 5.a Construction | 1
@plot {"x":[0,4],"y":[0,4],"size":80,"f":[["x**4*(log(x)-1)**2",[0.001,4],"C",[3.45,3.6]]],"p":[[1,1,""],[1.6487,1.847,"√e"],[2.718,0,"e"]]}
## 5.b Nombre de solutions | 0.5
$x^2(\ln x-1)=-1$ impose $\ln x-1<0$, donc $x<e$. Pour $0<x<e$, l’équation équivaut à $f(x)=1$ (on élève au carré). Sur $]0,\sqrt e]$, $f$ croît de $0$ à $1{,}8$ : une solution, $x=1$. Sur $[\sqrt e,e]$, $f$ décroît de $1{,}8$ à $0$ : une autre solution.
=> L’équation admet **deux** solutions.
! La droite $y=1$ coupe $(C)$ en trois points. Le troisième, d’abscisse supérieure à $e$, donne $x^2(\ln x-1)=+1$ : on le rejette.
## 6.a Parité de $g$ | 0.5
=> Pour tout $x\in\mathbb R$, $-x\in\mathbb R$ et $g(-x)=f(|-x|)=f(|x|)=g(x)$ : $g$ est paire.
## 6.b Courbe de $g$ | 0.5
Pour $x\ge0$, $g(x)=f(x)$. Pour $x\le0$, on complète par symétrie par rapport à l’axe des ordonnées.
@plot {"x":[-4,4],"y":[0,4],"size":56,"f":[["abs(x)<1e-6?0:x**4*(log(abs(x))-1)**2",[-4,4],"Cg",[-3.9,3.4]]]}
## 7.a Intégrale $I$ | 0.5
On pose $u(x)=\ln x-1$ et $v'(x)=x^4$, donc $u'(x)=\frac1x$ et $v(x)=\frac{x^5}5$.
=> $I=\left[\frac{x^5}5(\ln x-1)\right]_1^e-\frac15\int_1^ex^4dx=\frac15-\frac{e^5-1}{25}=\frac{6-e^5}{25}$
## 7.b Dérivée de $h$ | 0.5
=> $h'(x)=5x^4(\ln x-1)^2+x^5\times\frac2x(\ln x-1)=5f(x)+2x^4(\ln x-1)$
## 7.c Intégrale de $f$ | 0.5
On intègre de $1$ à $e$ : $h(e)-h(1)=5\int_1^ef(x)\,dx+2I$, avec $h(e)=0$ et $h(1)=1$.
=> $\int_1^ef(x)\,dx=-\frac15-\frac25I$
## 7.d Aire | 0.5
$f(x)\ge0$ sur $[1,e]$, donc l’aire est $\int_1^ef(x)\,dx=-\frac15-\frac{2(6-e^5)}{125}$.
=> $\mathcal A=\frac{2e^5-37}{125}\ \mathrm{cm}^2\approx2{,}08\ \mathrm{cm}^2$
