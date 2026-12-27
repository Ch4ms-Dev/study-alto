# Exercice 1 · Suites numériques | 3
## 1 Minoration de $u_n$ | 0.5
**Initialisation.** $u_0=0>-1$.
**Hérédité.** Supposons $u_n>-1$. Alors $2u_n+5>3>0$ et
$$u_{n+1}+1=\frac{u_n-2+2u_n+5}{2u_n+5}=\frac{3(u_n+1)}{2u_n+5}>0$$
=> Pour tout $n\in\mathbb N$ : $u_n>-1$
## 2 Monotonie et convergence | 0.5
$$u_{n+1}-u_n=\frac{u_n-2-2u_n^2-5u_n}{2u_n+5}=\frac{-2(u_n+1)^2}{2u_n+5}<0$$
=> $(u_n)$ est décroissante et minorée par $-1$ : elle converge.
## 3.a Suite $(v_n)$ | 0.5
$$v_{n+1}=\frac{3}{1+u_{n+1}}=\frac{2u_n+5}{u_n+1}=\frac{2(u_n+1)+3}{u_n+1}=2+v_n$$
=> $(v_n)$ est arithmétique de raison $2$ et de premier terme $v_0=\frac{3}{1+0}=3$.
## 3.b Expression et limite de $u_n$ | 0.5
$v_n=3+2n$ et $1+u_n=\frac{3}{v_n}$.
=> $u_n=\frac{3}{2n+3}-1=\frac{-2n}{2n+3}$ et $\lim\limits_{n\to+\infty}u_n=-1$
## 4.a Suite $(w_n)$ | 0.5
$w_n=e^{3-v_n}=e^{-2n}=\left(e^{-2}\right)^n$.
=> $(w_n)$ est géométrique de raison $e^{-2}$ et de premier terme $w_0=1$.
## 4.b Limite de $S_n$ | 0.5
$S_n=\frac{1-\left(e^{-2}\right)^{n+1}}{1-e^{-2}}$ et $0<e^{-2}<1$, donc $\left(e^{-2}\right)^{n+1}\to0$.
=> $\lim\limits_{n\to+\infty}S_n=\frac{1}{1-e^{-2}}=\frac{e^2}{e^2-1}$
# Exercice 2 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.5
$\vec u=\overrightarrow{\Omega A}(1,2,2)$, $\overrightarrow{AB}(-4,-1,3)$ et $\overrightarrow{AC}(2,-6,5)$.
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=13\vec i+26\vec j+26\vec k=13\,\vec u\ne\vec0$ : $A$, $B$ et $C$ ne sont pas alignés.
## 1.b Équation de $(ABC)$ | 0.25
$\vec u(1,2,2)$ est normal à $(ABC)$, donc $x+2y+2z+d=0$. Avec $A(2,1,2)$ : $2+2+4+d=0$, $d=-8$.
=> $(ABC):x+2y+2z-8=0$
## 1.c Plan tangent en $A$ | 0.5
$\Omega A=\|\vec u\|=\sqrt{1+4+4}=3=R$, donc $A\in(S)$. De plus $\overrightarrow{\Omega A}$ est normal à $(ABC)$ et $A\in(ABC)$.
=> $(ABC)$ est tangent à $(S)$ au point $A$.
## 2.a Point $H$ | 0.5
$(\Delta)$ est dirigée par $\vec n(3,4,1)$, normal à $(P)$ : $x=2+3t$, $y=1+4t$, $z=2+t$. On remplace dans l’équation de $(P)$ :
$$3(2+3t)+4(1+4t)+(2+t)+1=0\iff26t+13=0\iff t=-\frac12$$
=> $H\left(\frac12,-1,\frac32\right)$
## 2.b Point $D$ | 0.5
$H$ est le milieu de $[AD]$, donc $x_D=2x_H-x_A$, et de même pour $y$ et $z$.
=> $D(1-2,\,-2-1,\,3-2)$, soit $D(-1,-3,1)$
## 3.a Plan $(Q)$ tangent à $(S)$ | 0.25
$\overrightarrow{\Omega D}(-2,-2,1)$ et $\Omega D=\sqrt{4+4+1}=3=R$.
=> $D\in(S)$, $D\in(Q)$ et $\overrightarrow{\Omega D}$ est normal à $(Q)$ : $(Q)$ est tangent à $(S)$ en $D$.
## 3.b Intersection de $(Q)$ et $(ABC)$ | 0.5
$(Q):-2(x+1)-2(y+3)+(z-1)=0$, soit $2x+2y-z+9=0$.
- $B(-2,0,5)$ : $-4+0-5+9=0$, donc $B\in(Q)$.
- $C(4,-5,7)$ : $8-10-7+9=0$, donc $C\in(Q)$.
Les vecteurs normaux $(2,2,-1)$ et $(1,2,2)$ ne sont pas colinéaires : les deux plans se coupent suivant une droite, qui contient $B$ et $C$.
=> $(Q)\cap(ABC)=(BC)$
# Exercice 3 · Nombres complexes | 3
## 1.a Forme trigonométrique | 0.25
=> $|a|=\sqrt{\frac34+\frac94}=\sqrt3$ et $a=\sqrt3\left(\frac12+i\frac{\sqrt3}{2}\right)=\sqrt3\left(\cos\frac\pi3+i\sin\frac\pi3\right)$
## 1.b Puissance | 0.25
D’après la formule de Moivre, $\arg\left(a^{2022}\right)\equiv2022\times\frac\pi3=674\pi\equiv0\ [2\pi]$.
=> $a^{2022}=\left(\sqrt3\right)^{2022}=3^{1011}\in\mathbb R$
## 2 Angle de la rotation | 0.5
$a=e^{i\theta}\,\bar a$, donc $\theta\equiv\arg(a)-\arg(\bar a)\equiv\frac\pi3+\frac\pi3\ [2\pi]$.
=> Une mesure de l’angle de $R$ est $\frac{2\pi}{3}$.
## 3.a Condition sur $\alpha$ | 0.5
L’équation a deux racines complexes non réelles, donc $\Delta=3-4\alpha<0$. Le produit des racines vaut $\frac ca=\alpha$.
=> $\alpha>\frac34$ et $\alpha=z\bar z$
## 3.b Égalité de modules | 0.5
La somme des racines vaut $z+\bar z=\sqrt3$, donc $\bar z=\sqrt3-z$.
=> $|z|=|\bar z|=|\sqrt3-z|=|z-\sqrt3|$
## 3.c Médiatrice de $[OP]$ | 0.5
$|z|=|z-\sqrt3|$ signifie $OM=PM$. On prend les conjugués : $|\bar z|=|\bar z-\sqrt3|$, donc $ON=PN$.
=> $M$ et $N$ sont à égale distance de $O$ et de $P$ : ils appartiennent à la médiatrice $(\Delta)$ de $[OP]$.
## 3.d Valeur de $\alpha$ et intersection | 0.5
$|z-\sqrt3|=\sqrt3\iff|z|=\sqrt3\iff\alpha=z\bar z=|z|^2=3$, et $3>\frac34$.
Dans ce cas $PM=PN=\sqrt3$ : $M$ et $N$ sont sur le cercle de centre $P$ et de rayon $\sqrt3$, et sur $(\Delta)$. Or $a+\bar a=\sqrt3$ et $a\bar a=3$, donc les racines de $(E_3)$ sont $a$ et $\bar a$.
=> $\alpha=3$ ; les points d’intersection sont $A(a)$ et $B(\bar a)$.
# Exercice 4 · Probabilités | 3
## 1.a Au moins une boule noire | 0.5
? L’événement contraire « aucune boule noire » se calcule plus vite.
=> $p(A)=1-\frac{C_4^2}{C_6^2}=1-\frac{6}{15}=\frac35$
## 1.b Deux boules de même couleur | 0.5
=> $p(B)=\frac{C_4^2+C_2^2}{C_6^2}=\frac{6+1}{15}=\frac{7}{15}$
## 1.c Exactement trois fois | 0.5
On répète 5 fois la même épreuve de façon indépendante : loi binomiale de paramètres $5$ et $\frac{7}{15}$.
=> $p=C_5^3\left(\frac{7}{15}\right)^3\left(\frac{8}{15}\right)^2=\frac{219520}{759375}\approx0{,}29$
## 2.a Valeurs de $X$ | 0.25
=> Il y a seulement deux boules noires. La première boule blanche sort donc au 1er, au 2e ou au 3e tirage : $X\in\{1,2,3\}$.
## 2.b Calcul de $p(X=2)$ | 0.25
=> Une noire puis une blanche : $p(X=2)=\frac26\times\frac45=\frac{4}{15}$
## 2.c Loi de $X$ | 0.5
$p(X=1)=\frac46=\frac23$ et $p(X=3)=\frac26\times\frac15\times1=\frac1{15}$.
| $x_i$ | $1$ | $2$ | $3$ |
| $p(X=x_i)$ | $\frac{10}{15}$ | $\frac{4}{15}$ | $\frac{1}{15}$ |
## 2.d Au moins une boule noire | 0.5
On obtient au moins une boule noire quand $X\ge2$.
=> $p=1-p(X=1)=1-\frac23=\frac13$
# Problème · Fonction et intégrale | 8
## 1 Continuité en 2 | 0.5
$f(2)=(2-1)^2e^0=1$ et $f$ est continue à gauche en $2$. À droite, on pose $t=x-2\to0^+$ : $t^2\ln t=t\times t\ln t\to0$, donc $f(x)\to1$.
=> $\lim\limits_{x\to2^+}f(x)=\lim\limits_{x\to2^-}f(x)=f(2)=1$ : $f$ est continue en $2$.
## 2.a Taux d’accroissement | 0.25
$(x-1)^2=x(x-2)+1$, donc $f(x)-f(2)=x(x-2)e^{x(2-x)}+e^{x(2-x)}-1$. On divise par $x-2$ :
=> $\frac{f(x)-f(2)}{x-2}=xe^{x(2-x)}+\frac{e^{x(2-x)}-1}{x-2}=xe^{x(2-x)}-x\cdot\frac{e^{x(2-x)}-1}{x(2-x)}$
## 2.b Dérivabilité à gauche | 0.5
Quand $x\to2^-$, $X=x(2-x)\to0$ et $\frac{e^X-1}{X}\to1$. Le taux tend vers $2\times1-2\times1=0$.
=> $f$ est dérivable à gauche en $2$ et $f'_g(2)=0$.
## 2.c Dérivabilité en 2 | 0.75
À droite : $\frac{f(x)-f(2)}{x-2}=(x-2)\ln(x-2)\to0$ quand $x\to2^+$, donc $f'_d(2)=0=f'_g(2)$.
=> $f$ est dérivable en $2$ et $f'(2)=0$ : $(C)$ admet une tangente horizontale au point $(2,1)$.
## 3.a Autre écriture | 0.25
=> $f(x)=(x-1)^2e^{x(2-x)}=\left[x(x-2)+1\right]e^{x(2-x)}=x(x-2)e^{x(2-x)}+e^{x(2-x)}$
## 3.b Limite en $-\infty$ | 0.5
On pose $X=x(2-x)\to-\infty$. Alors $f(x)=-Xe^X+e^X\to0$.
=> $\lim\limits_{x\to-\infty}f(x)=0$ : l’axe des abscisses est asymptote à $(C)$ au voisinage de $-\infty$.
## 3.c Branche infinie en $+\infty$ | 0.75
$(x-2)^2\to+\infty$ et $\ln(x-2)\to+\infty$, donc $f(x)\to+\infty$. De plus $\frac{f(x)}{x}=\frac1x+\frac{(x-2)^2}{x}\ln(x-2)$ avec $\frac{(x-2)^2}{x}\to+\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=\lim\limits_{x\to+\infty}\frac{f(x)}{x}=+\infty$ : $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## 4.a Dérivée pour $x<2$ | 0.5
$f'(x)=2(x-1)e^{x(2-x)}+(x-1)^2(2-2x)e^{x(2-x)}=2(x-1)\left[1-(x-1)^2\right]e^{x(2-x)}$, et $1-(x-1)^2=x(2-x)$.
=> $f'(x)=2x(x-1)(2-x)e^{x(2-x)}$
## 4.b Dérivée pour $x>2$ | 0.5
=> $f'(x)=2(x-2)\ln(x-2)+(x-2)^2\times\frac{1}{x-2}=(x-2)\left(1+2\ln(x-2)\right)$
## 4.c Inéquation | 0.5
$1+2\ln(x-2)\le0\iff\ln(x-2)\le-\frac12\iff x-2\le e^{-\frac12}$.
=> $S=\left]2,\,2+\frac{1}{\sqrt e}\right]$
## 4.d Variations | 0.75
Pour $x<2$, $f'(x)$ a le signe de $x(x-1)$, car $2-x>0$. Pour $x>2$, il a le signe de $1+2\ln(x-2)$.
De plus $f(0)=1$, $f(1)=0$, $f(2)=1$ et $f\left(2+\frac1{\sqrt e}\right)=1-\frac{1}{2e}\approx0{,}8$.
|~ $x$ | $-\infty$ | | $0$ | | $1$ | | $2$ | | $2+\frac1{\sqrt e}$ | | $+\infty$ |
| $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | $0$ | $-$ | $0$ | $+$ | |
| $f(x)$ | _$0$ | $\nearrow$ | ^$1$ | $\searrow$ | _$0$ | $\nearrow$ | ^$1$ | $\searrow$ | _$0{,}8$ | $\nearrow$ | ^$+\infty$ |
## 5 Construction | 1
@plot {"x":[-2,4],"y":[-1,4],"size":76,"f":[["(x-1)**2*exp(x*(2-x))",[-2,2],"C",[-0.9,0.75]],["1+(x-2)**2*log(x-2)",[2.0001,4],"C",[3.95,3.6]]],"p":[[0,1,""],[1,0,""],[2,1,""],[2.607,0.816,""],[3,1,""]]}
## 6.a Intégration par parties | 0.5
On pose $u(x)=\ln(x-2)$ et $v'(x)=(x-2)^2$, donc $u'(x)=\frac{1}{x-2}$ et $v(x)=\frac{(x-2)^3}{3}$.
$$\int_\lambda^3(x-2)^2\ln(x-2)\,dx=\left[\frac{(x-2)^3}{3}\ln(x-2)\right]_\lambda^3-\frac13\int_\lambda^3(x-2)^2dx$$
$$=-\frac{(\lambda-2)^3}{3}\ln(\lambda-2)-\frac19\left(1-(\lambda-2)^3\right)$$
=> $\int_\lambda^3(x-2)^2\ln(x-2)\,dx=-\frac19+\frac13(\lambda-2)^3\left(\frac13-\ln(\lambda-2)\right)$
## 6.b Aire | 0.5
Sur $[\lambda,3]$, $0<x-2\le1$ donc $f(x)-1=(x-2)^2\ln(x-2)\le0$ : $(C)$ est au-dessous de la droite $y=1$.
=> $A(\lambda)=\int_\lambda^3(1-f(x))\,dx=\frac19-\frac13(\lambda-2)^3\left(\frac13-\ln(\lambda-2)\right)$ en $\mathrm{cm}^2$
## 6.c Limite de l’aire | 0.25
Avec $t=\lambda-2\to0^+$ : $t^3\to0$ et $t^3\ln t\to0$.
=> $\lim\limits_{\lambda\to2^+}A(\lambda)=\frac19\ \mathrm{cm}^2$
