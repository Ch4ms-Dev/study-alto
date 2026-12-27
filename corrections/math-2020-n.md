# Exercice 1 · Suites numériques | 4
## 1 Calcul de $u_1$ | 0.25
=> $u_1=\frac{2\times\frac32}{2\times\frac32+5}=\frac38$
## 2 Signe de $u_n$ | 0.5
**Initialisation.** $u_0=\frac32>0$.
**Hérédité.** Si $u_n>0$, alors $2u_n>0$ et $2u_n+5>0$, donc $u_{n+1}>0$.
=> Pour tout $n\in\mathbb N$ : $u_n>0$
## 3.a Majoration | 1
$u_n>0$, donc $2u_n+5\ge5$ et $u_{n+1}=\frac{2u_n}{2u_n+5}\le\frac25u_n$. De plus $u_{n+1}>0$.
**Récurrence.** Pour $n=0$ : $u_0=\frac32\le\frac32\left(\frac25\right)^0$. Si $u_n\le\frac32\left(\frac25\right)^n$, alors $u_{n+1}\le\frac25u_n\le\frac32\left(\frac25\right)^{n+1}$.
=> $0<u_{n+1}\le\frac25u_n$, et $0<u_n\le\frac32\left(\frac25\right)^n$ pour tout $n\in\mathbb N$
## 3.b Limite | 0.5
=> $0<\frac25<1$, donc $\frac32\left(\frac25\right)^n\to0$ et, par encadrement, $\lim\limits_{n\to+\infty}u_n=0$.
## 4.a Suite $(v_n)$ | 0.75
$$v_{n+1}=\frac{4u_{n+1}}{2u_{n+1}+3}=\frac{\dfrac{8u_n}{2u_n+5}}{\dfrac{4u_n+3(2u_n+5)}{2u_n+5}}=\frac{8u_n}{10u_n+15}=\frac25\times\frac{4u_n}{2u_n+3}$$
=> $v_{n+1}=\frac25v_n$ : $(v_n)$ est géométrique de raison $\frac25$.
## 4.b Expressions de $v_n$ et de $u_n$ | 1
$v_0=\frac{4\times\frac32}{3+3}=1$, donc $v_n=\left(\frac25\right)^n$. De $v_n(2u_n+3)=4u_n$, on tire $u_n(4-2v_n)=3v_n$.
=> $v_n=\left(\frac25\right)^n$ et $u_n=\frac{3v_n}{4-2v_n}=\frac{3\left(\frac25\right)^n}{4-2\left(\frac25\right)^n}$
# Exercice 2 · Nombres complexes | 5
## 1.a Discriminant | 0.5
$\Delta=4(\sqrt2+\sqrt6)^2-64=4(8+4\sqrt3-16)=-4(8-4\sqrt3)$, et $(\sqrt6-\sqrt2)^2=8-2\sqrt{12}=8-4\sqrt3$.
=> $\Delta=-4(\sqrt6-\sqrt2)^2$
## 1.b Solutions de $(E)$ | 1
$\Delta=\left(2i(\sqrt6-\sqrt2)\right)^2$.
=> $z_1=(\sqrt6+\sqrt2)+i(\sqrt6-\sqrt2)$ et $z_2=(\sqrt6+\sqrt2)-i(\sqrt6-\sqrt2)$
## 2.a Égalités | 0.75
$b\bar c=(1+i\sqrt3)(\sqrt2-i\sqrt2)=\sqrt2-i\sqrt2+i\sqrt6+\sqrt6=a$.
=> $b\bar c=a$, donc $ac=b\,c\bar c=b|c|^2=4b$
## 2.b Formes trigonométriques | 0.5
$|b|=2$ et $|c|=2$.
=> $b=2\left(\cos\frac\pi3+i\sin\frac\pi3\right)$ et $c=2\left(\cos\frac\pi4+i\sin\frac\pi4\right)$
## 2.c Forme trigonométrique de $a$ | 0.5
$|a|=|b|\,|c|=4$ et $\arg a\equiv\arg b-\arg c\equiv\frac\pi3-\frac\pi4\equiv\frac\pi{12}\ [2\pi]$.
=> $a=4\left(\cos\frac\pi{12}+i\sin\frac\pi{12}\right)$
## 3.a Écriture complexe de $R$ | 0.5
=> $z'=e^{i\frac\pi{12}}z=\frac a4z=\frac14az$
## 3.b Image de $C$ | 0.25
=> $\frac14ac=\frac14\times4b=b$ : l’image de $C$ par $R$ est $B$.
## 3.c Nature de $OBC$ | 0.25
=> $R(C)=B$, donc $OB=OC$ : le triangle $OBC$ est isocèle en $O$.
## 3.d Points alignés | 0.75
$a^4=4^4e^{i\frac{4\pi}{12}}=256\,e^{i\frac\pi3}=128\times2e^{i\frac\pi3}=128b$.
=> $d=128b$, donc $\overrightarrow{OD}=128\,\overrightarrow{OB}$ : $O$, $B$ et $D$ sont alignés.
# Exercice 3 · Limites, dérivabilité et calcul intégral | 4
## 1.a Dérivée de $g$ | 0.5
=> $g'(x)=2\times\frac1{2\sqrt x}-\frac1x=\frac{\sqrt x-1}x$
## 1.b Monotonie | 0.5
=> Si $x\ge1$, alors $\sqrt x\ge1$ et $g'(x)\ge0$ : $g$ est croissante sur $[1,+\infty[$.
## 1.c Encadrement de $\ln x$ | 0.5
Pour $x\ge1$ : $g(x)\ge g(1)=0$, donc $\ln x\le2\sqrt x-2\le2\sqrt x$. De plus $\ln x\ge0$.
=> $0\le\ln x\le2\sqrt x$
## 1.d Limite | 1
On élève au cube : $0\le(\ln x)^3\le8x\sqrt x$. On divise par $x^2=x\sqrt x\,\sqrt x$ : $0\le\frac{(\ln x)^3}{x^2}\le\frac8{\sqrt x}$. Or $\frac8{\sqrt x}\to0$.
=> Par encadrement, $\lim\limits_{x\to+\infty}\frac{(\ln x)^3}{x^2}=0$
## 2.a Primitive | 0.75
=> $G'(x)=\left(-1+\frac43\sqrt x-\ln x\right)+x\left(\frac2{3\sqrt x}-\frac1x\right)=-1+\frac43\sqrt x-\ln x+\frac23\sqrt x-1=2\sqrt x-2-\ln x=g(x)$
## 2.b Intégrale | 0.75
$G(4)=4\left(-1+\frac83-\ln4\right)=\frac{20}3-8\ln2$ et $G(1)=\frac13$.
=> $\int_1^4g(x)\,dx=G(4)-G(1)=\frac{19}3-8\ln2$
# Problème · Étude d’une fonction | 7
## 1 Limites | 0.5
En $-\infty$ : $e^{x-2}\to0$ et $-x+\frac52\to+\infty$. En $+\infty$ : $e^{x-2}(e^{x-2}-4)\to+\infty$ et $-x\to-\infty$.
=> $\lim\limits_{x\to-\infty}f(x)=+\infty$ et $\lim\limits_{x\to+\infty}f(x)=-\infty$
## 2.a Asymptote | 0.5
=> $f(x)-\left(-x+\frac52\right)=-\frac12e^{x-2}(e^{x-2}-4)\to0$ en $-\infty$ : $(\Delta)$ est asymptote à $(C)$ au voisinage de $-\infty$.
## 2.b Position relative | 0.75
$e^{x-2}-4=0\iff x=2+\ln4$. La différence $-\frac12e^{x-2}(e^{x-2}-4)$ a le signe contraire de $e^{x-2}-4$.
=> Si $x\le2+\ln4$, la différence est positive : $(C)$ est au-dessus de $(\Delta)$. Si $x\ge2+\ln4$, elle est négative : $(C)$ est en dessous.
## 3 Branche infinie en $+\infty$ | 0.5
$$\frac{f(x)}x=-1+\frac5{2x}-\frac12\times\frac{e^{x-2}}x(e^{x-2}-4)$$
$\frac{e^{x-2}}x\to+\infty$ et $e^{x-2}-4\to+\infty$.
=> $\lim\limits_{x\to+\infty}\frac{f(x)}x=-\infty$ : $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## 4.a Dérivée | 0.5
On écrit $f(x)=-x+\frac52-\frac12e^{2(x-2)}+2e^{x-2}$.
=> $f'(x)=-1-e^{2(x-2)}+2e^{x-2}=-\left(e^{x-2}-1\right)^2$
## 4.b Tableau de variations | 0.25
$f'(x)\le0$ et $f'(x)=0$ seulement pour $x=2$, avec $f(2)=2$.
|~ $x$ | $-\infty$ | | $2$ | | $+\infty$ |
| $f'(x)$ | | $-$ | $0$ | $-$ | |
| $f(x)$ | ^$+\infty$ | $\searrow$ | $2$ | $\searrow$ | _$-\infty$ |
## 5 Point d’inflexion | 0.75
$f''(x)=-2e^{x-2}(e^{x-2}-1)$ : $f''(x)>0$ si $x<2$ et $f''(x)<0$ si $x>2$.
=> $f''$ s’annule en $2$ en changeant de signe, et $f(2)=2$ : $A(2,2)$ est un point d’inflexion de $(C)$.
## 6 Solution de $f(x)=0$ | 0.5
$f$ est continue et strictement décroissante sur $\mathbb R$, et $f(\mathbb R)=\mathbb R$ : l’équation a une solution unique $\alpha$. De plus $f(2+\ln3)=2-\ln3>0$ et $f(2+\ln4)=\frac12-\ln4<0$.
=> $2+\ln3<\alpha<2+\ln4$
## 7 Construction | 1
La tangente en $A$ est horizontale.
@plot {"x":[-2,5],"y":[-2,5],"size":48,"f":[["-x+2.5-0.5*exp(x-2)*(exp(x-2)-4)",[-2,5],"C",[0.55,2.95]],["-x+2.5",[-2,5],"Δ",[-0.9,2.8]]],"p":[[2,2,"A"],[3.23,0,"α"]]}
## 8.a Fonction réciproque | 0.5
=> $f$ est continue et strictement décroissante sur $\mathbb R$, et $f(\mathbb R)=\mathbb R$ : elle admet une fonction réciproque $f^{-1}$ définie sur $\mathbb R$.
## 8.b Courbe de $f^{-1}$ | 0.75
C’est la symétrique de $(C)$ par rapport à la droite $y=x$. Comme $(\Delta)$ est perpendiculaire à cette droite, $(\Delta)$ est aussi asymptote à la courbe de $f^{-1}$.
@plot {"x":[-2,5],"y":[-2,5],"size":48,"f":[["-x+2.5-0.5*exp(x-2)*(exp(x-2)-4)",[-2,5],"C",[0.55,2.95]],["INV",[-2,5],"f⁻¹",[2.9,0.9]],["-x+2.5",[-2,5],"Δ",[-0.9,2.8]],["x",[-2,5],"y = x",[4.0,4.55]]],"p":[[2,2,"A"]]}
## 8.c Dérivée de $f^{-1}$ | 0.5
$f(2+\ln3)=2-\ln3$ et $f'(2+\ln3)=-(3-1)^2=-4\ne0$.
=> $\left(f^{-1}\right)'(2-\ln3)=\frac1{f'(2+\ln3)}=-\frac14$
