# Exercice 1 · Suites numériques | 2
## 1 Majoration | 0.5
**Initialisation.** $u_0=1<2$.
**Hérédité.** $u_{n+1}-2=\frac{3u_n-8-4u_n+10}{2u_n-5}=\frac{2-u_n}{2u_n-5}$. Si $u_n<2$, alors $2-u_n>0$ et $2u_n-5<0$, donc $u_{n+1}-2<0$.
=> Pour tout $n\in\mathbb N$ : $u_n<2$
## 2.a Suite arithmétique | 0.5
$u_{n+1}-3=\frac{3u_n-8-6u_n+15}{2u_n-5}=\frac{7-3u_n}{2u_n-5}$, donc $v_{n+1}=\frac{7-3u_n}{2-u_n}=\frac{3u_n-7}{u_n-2}$.
=> $v_{n+1}-v_n=\frac{3u_n-7-(u_n-3)}{u_n-2}=\frac{2u_n-4}{u_n-2}=2$ : $(v_n)$ est arithmétique de raison $2$.
## 2.b Expressions de $v_n$ et de $u_n$ | 0.75
$v_0=\frac{1-3}{1-2}=2$, donc $v_n=2+2n$. De $v_n(u_n-2)=u_n-3$, on tire $u_n=\frac{2v_n-3}{v_n-1}$.
=> $v_n=2n+2$ et $u_n=\frac{4n+1}{2n+1}$
## 2.c Limite | 0.25
=> $\lim\limits_{n\to+\infty}u_n=\frac42=2$
# Exercice 2 · Nombres complexes | 5
## 1 Équation du second degré | 0.75
$\Delta=2-4=-2=(i\sqrt2)^2$.
=> $S=\left\{\frac{\sqrt2}2+\frac{\sqrt2}2i\,;\frac{\sqrt2}2-\frac{\sqrt2}2i\right\}$
## 2.a Forme trigonométrique et puissance | 0.75
$a=\cos\frac\pi4+i\sin\frac\pi4$. D’après la formule de Moivre, $a^{2020}=\cos(505\pi)+i\sin(505\pi)$.
=> $a^{2020}=-1$ : c’est un nombre réel.
## 2.b Carré de $b$ | 0.5
=> $b^2=\cos\frac{2\pi}8+i\sin\frac{2\pi}8=\cos\frac\pi4+i\sin\frac\pi4=a$
## 3.a Écriture complexe de $R$ | 0.25
=> $z'=e^{i\frac\pi8}z=bz$
## 3.b Images de $C$ et de $B$ | 0.5
=> $b\times c=b$ : l’image de $C$ est $B$. $b\times b=b^2=a$ : l’image de $B$ est $A$.
## 4.a Nature de $ABC$ | 0.75
$a-b=b^2-b=b(b-1)$ et $|b|=1$, donc $|a-b|=|b|\,|b-1|=|b-1|=|b-c|$.
=> $BA=BC$ : le triangle $ABC$ est isocèle en $B$.
## 4.b Mesure de l’angle | 0.5
$$\frac{c-b}{a-b}=\frac{1-b}{b(b-1)}=-\frac1b=-\bar b=e^{i\pi}e^{-i\frac\pi8}$$
=> $\left(\overrightarrow{BA},\overrightarrow{BC}\right)\equiv\pi-\frac\pi8\equiv\frac{7\pi}8\ [2\pi]$
## 5.a Affixe de $D$ | 0.25
=> $\vec u$ a pour affixe $1$, donc $d=a+1=b^2+1$.
## 5.b Points alignés | 0.75
$|b|=1$, donc $\frac1b=\bar b$ et $\frac{b^2+1}b=b+\frac1b=b+\bar b$.
=> $\frac db=b+\bar b=2\cos\frac\pi8$ est réel : $O$, $B$ et $D$ sont alignés.
# Exercice 3 · Dérivabilité et calcul intégral | 4
## 1.a Dérivée de $u$ | 0.5
=> $u'(x)=e^x-2+3e^{-x}=\frac{e^{2x}-2e^x+3}{e^x}=\frac{(e^x-1)^2+2}{e^x}$
## 1.b Tableau de variations | 0.25
$u'(x)>0$ pour tout $x\in\mathbb R$.
|~ $x$ | $-\infty$ | | $+\infty$ |
| $u'(x)$ | | $+$ | |
| $u(x)$ | | $\nearrow$ | |
## 1.c Signe de $u$ | 0.5
$u$ est strictement croissante et $u(0)=1+2-3=0$.
=> $u(x)\le0$ sur $]-\infty,0]$ et $u(x)\ge0$ sur $[0,+\infty[$.
## 2.a Factorisation | 0.5
=> $e^xu(x)=e^{2x}-2xe^x+2e^x-3e^xe^{-x}=e^{2x}-2xe^x+2e^x-3=v(x)$
## 2.b Signe de $v$ | 0.5
=> $e^x>0$, donc $v$ a le signe de $u$ : $v(x)\le0$ sur $]-\infty,0]$ et $v(x)\ge0$ sur $[0,+\infty[$.
## 3.a Primitive | 0.5
=> $W'(x)=e^{2x}-2e^x+(4-2x)e^x-3=e^{2x}-2xe^x+2e^x-3=v(x)$
## 3.b Intégrale | 0.5
$W(2)=\frac12e^4+0-6$ et $W(0)=\frac12+4=\frac92$.
=> $\int_0^2v(x)\,dx=W(2)-W(0)=\frac{e^4-21}2$
## 3.c Minimum de $W$ | 0.75
$W'(x)=v(x)$ : $W$ est décroissante sur $]-\infty,0]$ et croissante sur $[0,+\infty[$.
=> $W$ admet un minimum absolu en $0$, égal à $W(0)=\frac92$.
# Problème · Fonction et suite | 9
## I-1 Signe de $g'$ | 0.5
=> $g'(x)=-e^{1-x}-\frac1{x^2}<0$ pour tout $x>0$
## I-2 Signe de $g$ | 0.5
$g$ est strictement décroissante et $g(1)=0$.
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $g(x)$ | // | $+$ | $0$ | $-$ | |
## II-1 Limite en 0 | 0.5
Quand $x\to0^+$ : $(1-x)e^{1-x}\to e$, $-x^2+5x-3\to-3$ et $-2\ln x\to+\infty$.
=> $\lim\limits_{x\to0^+}f(x)=+\infty$ : la droite $x=0$ est asymptote verticale à $(C)$.
## II-2.a Limite en $+\infty$ | 0.5
$(1-x)e^{1-x}=te^t$ avec $t=1-x\to-\infty$, donc ce terme tend vers $0$. $-x^2+5x-3\to-\infty$ et $-2\ln x\to-\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=-\infty$
## II-2.b Branche infinie | 0.75
$$\frac{f(x)}x=\frac{(1-x)e^{1-x}}x-x+5-\frac3x-2\frac{\ln x}x$$
=> $\lim\limits_{x\to+\infty}\frac{f(x)}x=-\infty$ : $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## II-3.a Dérivée | 1
$$f'(x)=-e^{1-x}-(1-x)e^{1-x}-2x+5-\frac2x=(x-2)e^{1-x}-2x+5-\frac2x$$
$(x-2)\left(\frac1x-2\right)=1-2x-\frac2x+4=-2x+5-\frac2x$.
=> $f'(x)=(x-2)\left(e^{1-x}+\frac1x-2\right)=(x-2)g(x)$
## II-3.b Variations | 0.75
|~ $x$ | $0$ | | $1$ | | $2$ | | $+\infty$ |
| $x-2$ | | $-$ | | $-$ | $0$ | $+$ | |
| $g(x)$ | // | $+$ | $0$ | $-$ | | $-$ | |
| $f'(x)$ | // | $-$ | $0$ | $+$ | $0$ | $-$ | |
=> $f$ est décroissante sur $]0,1]$ et sur $[2,+\infty[$, croissante sur $[1,2]$.
## II-3.c Tableau de variations | 0.25
$f(1)=0-1+5-3-0=1$.
|~ $x$ | $0$ | | $1$ | | $2$ | | $+\infty$ |
| $f'(x)$ | // | $-$ | $0$ | $+$ | $0$ | $-$ | |
| $f(x)$ | // | $\searrow$ | _$1$ | $\nearrow$ | ^$1{,}25$ | $\searrow$ | _$-\infty$ |
## II-4 Solution de $f(x)=0$ | 0.5
=> $f$ est continue et strictement décroissante sur $[3,4]$, et $f(3)\times f(4)<0$ : l’équation $f(x)=0$ admet une solution unique dans $]3,4[$.
## II-5 Construction | 1
@plot {"x":[-0.5,4.5],"y":[-2.5,4],"size":58,"f":[["(1-x)*exp(1-x)-x*x+5*x-3-2*log(x)",[0.02,4.5],"C",[0.3,3.3]]],"p":[[1,1,""],[2,1.25,""],[3.25,0,""]],"seg":[[1,0,1,1],[2,0,2,1.25]]}
## III-1.a Comparaison | 0.5
=> $h$ est décroissante sur $[1,2]$ et $h(1)=0$, donc $h(x)\le0$, c’est-à-dire $f(x)\le x$ pour tout $x\in[1,2]$.
## III-1.b Solution unique | 0.25
=> $h$ est strictement décroissante sur $[1,2]$ et $h(1)=0$ : $h$ ne s’annule qu’en $1$. $1$ est l’unique solution de $f(x)=x$.
## III-2.a Encadrement | 0.75
**Initialisation.** $u_0=2$, donc $1\le u_0\le2$.
**Hérédité.** Si $1\le u_n\le2$, comme $f$ est croissante sur $[1,2]$ : $f(1)\le f(u_n)\le f(2)$, soit $1\le u_{n+1}\le1{,}25\le2$.
=> Pour tout $n\in\mathbb N$ : $1\le u_n\le2$
## III-2.b Monotonie | 0.5
=> $u_n\in[1,2]$, donc $u_{n+1}=f(u_n)\le u_n$ (question 1.a) : $(u_n)$ est décroissante.
## III-2.c Convergence et limite | 0.75
$(u_n)$ est décroissante et minorée par $1$, donc elle converge vers $\ell\in[1,2]$. $f$ est continue sur $[1,2]$, donc $f(\ell)=\ell$.
=> D’après 1.b, $\lim\limits_{n\to+\infty}u_n=1$
