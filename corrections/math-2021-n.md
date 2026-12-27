# Exercice 1 · Fonctions numériques | 2
## 1.a Équation | 0.5
On pose $t=e^x>0$ : $t^2-4t+3=0\iff(t-1)(t-3)=0$, donc $e^x=1$ ou $e^x=3$.
=> $S=\{0\,;\ln3\}$
## 1.b Inéquation | 0.5
$(e^x-1)(e^x-3)\le0\iff1\le e^x\le3$.
=> $S=[0\,;\ln3]$
## 1.c Limite | 0.5
? On obtient $\frac00$ : factorise, puis simplifie par $e^x-1$.
=> $\lim\limits_{x\to0}\frac{(e^x-1)(e^x-3)}{(e^x-1)(e^x+1)}=\lim\limits_{x\to0}\frac{e^x-3}{e^x+1}=\frac{-2}2=-1$
## 2 Existence d’une solution | 0.5
Soit $g(x)=e^{2x}+e^x+4x$, continue sur $[-1,0]$. $g(-1)=e^{-2}+e^{-1}-4\approx-3{,}5<0$ et $g(0)=2>0$.
=> D’après le théorème des valeurs intermédiaires, l’équation admet une solution dans $[-1,0]$.
# Exercice 2 · Suites numériques | 4
## 1 Calcul de $u_1$ | 0.25
=> $u_1=\frac{\frac12}{3-1}=\frac14$
## 2 Encadrement | 0.5
**Initialisation.** $u_0=\frac12$, donc $0<u_0\le\frac12$.
**Hérédité.** Si $0<u_n\le\frac12$, alors $2\le3-2u_n<3$. Donc $u_{n+1}>0$ et $u_{n+1}=\frac{u_n}{3-2u_n}\le\frac{u_n}2\le\frac14\le\frac12$.
=> Pour tout $n\in\mathbb N$ : $0<u_n\le\frac12$
## 3.a Majoration du rapport | 0.5
=> $\frac{u_{n+1}}{u_n}=\frac1{3-2u_n}$ et $3-2u_n\ge2$, donc $\frac{u_{n+1}}{u_n}\le\frac12$.
## 3.b Monotonie | 0.5
=> $u_n>0$ et $\frac{u_{n+1}}{u_n}\le\frac12<1$, donc $u_{n+1}<u_n$ : $(u_n)$ est décroissante.
## 4.a Majoration et limite | 0.75
**Initialisation.** $u_0=\frac12\le\left(\frac12\right)^1$.
**Hérédité.** Si $0<u_n\le\left(\frac12\right)^{n+1}$, alors $0<u_{n+1}\le\frac12u_n\le\left(\frac12\right)^{n+2}$.
Donc $0<u_n\le\left(\frac12\right)^{n+1}$ pour tout $n$, et $\left(\frac12\right)^{n+1}\to0$.
=> $\lim\limits_{n\to+\infty}u_n=0$
## 4.b Limite de $v_n$ | 0.5
=> $3-2u_n\to3$ et $\ln$ est continue en $3$, donc $\lim\limits_{n\to+\infty}v_n=\ln3$.
## 5.a Égalité | 0.5
=> $\frac1{u_{n+1}}-1=\frac{3-2u_n}{u_n}-1=\frac{3-3u_n}{u_n}=3\left(\frac1{u_n}-1\right)$
## 5.b Expression de $u_n$ | 0.5
La suite $\left(\frac1{u_n}-1\right)$ est géométrique de raison $3$ et de premier terme $\frac1{u_0}-1=1$, donc $\frac1{u_n}-1=3^n$.
=> $u_n=\frac1{1+3^n}$
# Exercice 3 · Nombres complexes | 5
## 1 Équation du second degré | 0.75
$\Delta=3-4=-1=i^2$.
=> $S=\left\{\frac{\sqrt3+i}2\,;\frac{\sqrt3-i}2\right\}$
## 2.a Forme algébrique de $a$ | 0.25
=> $a=\cos\frac\pi6+i\sin\frac\pi6=\frac{\sqrt3}2+\frac12i$
## 2.b Produit $\bar ab$ | 0.5
=> $\bar ab=\left(\frac{\sqrt3}2-\frac12i\right)\left(\frac32+\frac{\sqrt3}2i\right)=\frac{3\sqrt3}4+\frac34i-\frac34i+\frac{\sqrt3}4=\sqrt3$
## 3 Homothétie | 0.5
On multiplie $\bar ab=\sqrt3$ par $a$. Comme $a\bar a=|a|^2=1$, on obtient $b=\sqrt3\,a$, donc $\overrightarrow{OB}=\sqrt3\,\overrightarrow{OA}$.
=> $B$ est l’image de $A$ par l’homothétie de centre $O$ et de rapport $\sqrt3$.
## 4.a Écriture complexe de $R$ | 0.5
=> $z'-a=e^{i\frac\pi2}(z-a)$, donc $z'=i(z-a)+a$
## 4.b Affixe de $D$ | 0.25
$\bar a-a=-2i\,\mathrm{Im}(a)=-i$.
=> $d=i(\bar a-a)+a=i(-i)+a=a+1$
## 4.c Nature de $ADIO$ | 0.5
$d-a=1$ est l’affixe de $\overrightarrow{AD}$ et de $\overrightarrow{OI}$ : $\overrightarrow{AD}=\overrightarrow{OI}$, donc $ADIO$ est un parallélogramme. De plus $OA=|a|=1=OI$.
=> $ADIO$ est un parallélogramme avec deux côtés consécutifs égaux : c’est un losange.
## 5.a Argument de $d-b$ | 0.75
$$d-b=\frac{\sqrt3}2+1-\frac32+i\left(\frac12-\frac{\sqrt3}2\right)=\frac{\sqrt3-1}2-\frac{\sqrt3-1}2i=\frac{\sqrt3-1}2(1-i)$$
$\frac{\sqrt3-1}2>0$, donc $\arg(d-b)\equiv\arg(1-i)\ [2\pi]$.
=> $\arg(d-b)\equiv-\frac\pi4\ [2\pi]$
## 5.b Forme trigonométrique | 0.5
=> $1-b=-\frac12-\frac{\sqrt3}2i=\cos\left(-\frac{2\pi}3\right)+i\sin\left(-\frac{2\pi}3\right)$
## 5.c Mesure de l’angle | 0.5
$\left(\overrightarrow{BI},\overrightarrow{BD}\right)\equiv\arg(d-b)-\arg(1-b)\ [2\pi]$.
=> $\left(\overrightarrow{BI},\overrightarrow{BD}\right)\equiv-\frac\pi4+\frac{2\pi}3\equiv\frac{5\pi}{12}\ [2\pi]$
# Problème · Étude de fonctions | 9
## 1 Continuité à droite en 0 | 0.5
=> $\lim\limits_{x\to0^+}(2x\ln x-2x)=0=f(0)$, car $x\ln x\to0$ : $f$ est continue à droite en $0$.
## 2.a Limite en $+\infty$ | 0.5
=> $f(x)=2x(\ln x-1)$, donc $\lim\limits_{x\to+\infty}f(x)=+\infty$
## 2.b Branche infinie | 0.5
=> $\frac{f(x)}x=2(\ln x-1)\to+\infty$ : $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## 3.a Étude à droite en 0 | 0.75
$\frac{f(x)-f(0)}{x-0}=2(\ln x-1)\to-\infty$ quand $x\to0^+$.
=> $f$ n’est pas dérivable à droite en $0$ : $(C)$ admet à l’origine une demi-tangente verticale, dirigée vers le bas.
## 3.b Dérivée | 0.5
=> $f'(x)=2\ln x+2x\times\frac1x-2=2\ln x$
## 3.c Tableau de variations | 0.5
$f'(x)$ a le signe de $\ln x$, et $f(1)=-2$.
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $f'(x)$ | // | $-$ | $0$ | $+$ | |
| $f(x)$ | ^$0$ | $\searrow$ | _$-2$ | $\nearrow$ | ^$+\infty$ |
## 4.a Équations | 0.5
Pour $x>0$ : $f(x)=0\iff\ln x=1$ ; $f(x)=x\iff2\ln x-2=1\iff\ln x=\frac32$.
=> $f(x)=0\iff x=e$ ; $f(x)=x\iff x=e^{\frac32}\approx4{,}5$
## 4.b Construction de $(C)$ | 1
@plot {"x":[-2.5,6.5],"y":[-2.5,6.5],"size":38,"f":[["x<1e-6?0:2*x*log(x)-2*x",[0,6.5],"C",[5.35,6.0]],["x",[-2.5,6.5],"y = x",[5.75,5.3]]],"p":[[1,-2,""],[2.718,0,"e"],[4.4817,4.4817,""]]}
## 5.a Intégration par parties | 0.5
On pose $u(x)=\ln x$ et $v'(x)=x$, donc $u'(x)=\frac1x$ et $v(x)=\frac{x^2}2$.
=> $\int_1^ex\ln x\,dx=\left[\frac{x^2}2\ln x\right]_1^e-\int_1^e\frac x2dx=\frac{e^2}2-\frac{e^2-1}4=\frac{1+e^2}4$
## 5.b Intégrale de $f$ | 0.5
=> $\int_1^ef(x)\,dx=2\times\frac{1+e^2}4-\Big[x^2\Big]_1^e=\frac{1+e^2}2-e^2+1=\frac{3-e^2}2$
## 6.a Minimum | 0.25
=> D’après le tableau, le minimum de $f$ sur $]0,+\infty[$ est $f(1)=-2$.
## 6.b Inégalité | 0.5
Pour tout $x>0$ : $2x\ln x-2x\ge-2$, donc $x\ln x\ge x-1$. On divise par $x>0$.
=> $\ln x\ge\frac{x-1}x$
## 7.a Fonction réciproque | 0.5
$g$ est continue et strictement croissante sur $[1,+\infty[$.
=> $g$ admet une fonction réciproque $g^{-1}$ définie sur $J=g([1,+\infty[)=[-2,+\infty[$.
## 7.b Courbe de $g^{-1}$ | 0.75
La courbe de $g^{-1}$ est la symétrique de celle de $g$ par rapport à la droite $y=x$.
@plot {"x":[-2.5,6.5],"y":[-2.5,6.5],"size":38,"f":[["2*x*log(x)-2*x",[1,6.5],"C",[5.35,6.0]],["INV",[-2,6.5],"g⁻¹",[5.6,4.35]],["x",[-2.5,6.5],"y = x",[5.75,5.45]]],"p":[[1,-2,""],[-2,1,""],[4.4817,4.4817,""]]}
## 8.a Continuité de $h$ en 0 | 0.5
$\lim\limits_{x\to0^-}(x^3+3x)=0=h(0)$ et $\lim\limits_{x\to0^+}h(x)=\lim\limits_{x\to0^+}f(x)=0=h(0)$.
=> $h$ est continue en $0$.
## 8.b Dérivabilité à gauche en 0 | 0.5
$\frac{h(x)-h(0)}x=x^2+3\to3$ quand $x\to0^-$.
=> $h$ est dérivable à gauche en $0$ et $h'_g(0)=3$ : la courbe de $h$ admet une demi-tangente de coefficient directeur $3$ à gauche de l’origine.
## 8.c Dérivabilité en 0 | 0.25
=> $h$ n’est pas dérivable à droite en $0$ (question 3.a), donc $h$ n’est pas dérivable en $0$.
