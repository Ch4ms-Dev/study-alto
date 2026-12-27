# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Centre et rayon | 0.5
$x^2+y^2+z^2-2x-2y-2z-1=0\iff(x-1)^2+(y-1)^2+(z-1)^2=1+3=4$
=> $(S)$ a pour centre $\Omega(1\,;1\,;1)$ et pour rayon 2.
## 1.b Distance et intersection | 0.5
=> $d(\Omega,(P))=\frac{|1-1|}{\sqrt{1^2+(-1)^2}}=0<2$ : le plan $(P)$ coupe $(S)$ suivant un cercle $(C)$.
## 1.c Centre et rayon du cercle | 0.5
$d(\Omega,(P))=0$, donc $\Omega\in(P)$ : le projeté orthogonal de $\Omega$ sur $(P)$ est $\Omega$ lui-même. Le rayon vaut $\sqrt{4-0}=2$.
=> $(C)$ a pour centre $\Omega(1\,;1\,;1)$ et pour rayon 2 : c’est un grand cercle de la sphère.
## 2.a Vecteur directeur | 0.25
=> $\vec u(0\,;1\,;-1)$ est normal au plan $(P)$ : $y-z=0$. La droite $(\Delta)$ est orthogonale à $(P)$, donc $\vec u$ la dirige.
## 2.b Droite et sphère | 0.75
$\overrightarrow{\Omega A}(0\,;-3\,;1)$ et $\vec u(0\,;1\,;-1)$, donc $\overrightarrow{\Omega A}\wedge\vec u=2\vec i$.
Sa norme vaut 2, et $\sqrt2\,\|\vec u\|=\sqrt2\times\sqrt2=2$ : l’égalité est vérifiée.
$$d(\Omega,(\Delta))=\frac{\|\overrightarrow{\Omega A}\wedge\vec u\|}{\|\vec u\|}=\sqrt2$$
=> $d(\Omega,(\Delta))=\sqrt2<2$ : la droite $(\Delta)$ coupe la sphère $(S)$ en deux points.
## 2.c Points d’intersection | 0.5
$(\Delta)$ : $x=1$, $y=-2+t$, $z=2-t$. On remplace dans $(x-1)^2+(y-1)^2+(z-1)^2=4$ :
$$(t-3)^2+(1-t)^2=4\iff t^2-4t+3=0\iff t=1\ \text{ou}\ t=3$$
=> Les points d’intersection sont $(1\,;-1\,;1)$ et $(1\,;1\,;-1)$.
# Exercice 2 · Calcul des probabilités | 3
## 1 $p(A)$ et $p(B)$ | 1.5
Tirage simultané de 4 boules parmi 10 : $\operatorname{card}\Omega=C_{10}^4=210$. L’urne contient 5 blanches, 3 rouges et 2 vertes.
- $A$ : une verte et trois non vertes, $C_2^1\times C_8^3=2\times56=112$.
- $B$ : trois blanches et une autre, ou trois rouges et une autre, $C_5^3\times C_5^1+C_3^3\times C_7^1=50+7=57$.
=> $p(A)=\frac{112}{210}=\frac8{15}$ et $p(B)=\frac{57}{210}=\frac{19}{70}$
! Avec les vertes, « trois de même couleur » est impossible : il n’y en a que deux.
## 2.a $p(X=2)$ | 0.5
Deux vertes et deux non vertes :
=> $p(X=2)=\frac{C_2^2\times C_8^2}{210}=\frac{28}{210}=\frac2{15}$
## 2.b Loi de $X$ et espérance | 1
$X$ prend les valeurs 0, 1 et 2. $p(X=0)=\frac{C_8^4}{210}=\frac{70}{210}=\frac13$ et $p(X=1)=p(A)=\frac8{15}$.
| $x_i$ | $0$ | $1$ | $2$ |
| $p(X=x_i)$ | $\frac13$ | $\frac8{15}$ | $\frac2{15}$ |
=> $E(X)=0\times\frac13+1\times\frac8{15}+2\times\frac2{15}=\frac{12}{15}=\frac45$
# Exercice 3 · Nombres complexes | 3
## 1 Équation $z^2+4z+8=0$ | 0.75
$\Delta=16-32=-16=(4i)^2$
=> $z_1=-2-2i$ et $z_2=-2+2i$
## 2.a Écriture complexe de $R$ | 0.5
$z'-a=e^{-i\frac\pi2}(z-a)=-i(z-a)$, donc $z'=-iz+ia+a$, avec $ia+a=(-2i-2)+(-2+2i)=-4$.
=> $z'=-iz-4$
## 2.b Image de $C$ et nature de $ABC$ | 0.75
$-ic-4=-i(4+8i)-4=-4i+8-4=4-4i=b$, donc $R(C)=B$.
$R$ est la rotation de centre $A$ et d’angle $-\frac\pi2$ : $AC=AB$ et $\left(\overrightarrow{AC},\overrightarrow{AB}\right)\equiv-\frac\pi2\ [2\pi]$.
=> Le triangle $ABC$ est rectangle et isocèle en $A$.
## 3.a Calcul de $|c-\omega|$ | 0.5
$\omega=\frac{b+c}2=\frac{8+4i}2=4+2i$
=> $|c-\omega|=|4+8i-4-2i|=|6i|=6$
## 3.b Cercle circonscrit | 0.5
$|z-\omega|=6\iff\Omega M=6$ : l’ensemble est le cercle de centre $\Omega$ et de rayon 6.
$\Omega C=6$ ; $\Omega B=\Omega C=6$ car $\Omega$ est le milieu de $[BC]$ ; $\Omega A=|a-\omega|=|-6|=6$.
=> Ce cercle passe par $A$, $B$ et $C$ : c’est le cercle circonscrit au triangle $ABC$.
# Exercice 4 · Suites numériques | 2.5
## 1.a $u_n>16$ | 0.5
**Initialisation.** $u_0=17>16$.
**Hérédité.** Si $u_n>16$, alors $\frac14u_n>4$ et $u_{n+1}=\frac14u_n+12>16$.
=> Pour tout $n\in\mathbb N$ : $u_n>16$
## 1.b Monotonie et convergence | 0.5
$u_{n+1}-u_n=12-\frac34u_n=-\frac34(u_n-16)<0$
=> $(u_n)$ est décroissante et minorée par 16, donc elle est convergente.
## 2.a Suite géométrique | 0.5
$v_{n+1}=u_{n+1}-16=\frac14u_n-4=\frac14(u_n-16)$
=> $v_{n+1}=\frac14v_n$ : $(v_n)$ est géométrique de raison $\frac14$ et de premier terme $v_0=1$.
## 2.b Expression de $u_n$ et limite | 0.5
$v_n=\left(\frac14\right)^n$ et $u_n=v_n+16$.
=> $u_n=16+\left(\frac14\right)^n$, et $-1<\frac14<1$ donc $\lim\limits_{n\to+\infty}u_n=16$
## 2.c Plus petit $n$ tel que $u_n<16{,}0001$ | 0.5
$\left(\frac14\right)^n<10^{-4}\iff-n\ln4<-4\ln10\iff n>\frac{4\ln10}{\ln4}\approx6{,}64$
=> Le plus petit entier est $n=7$.
! On divise par $-\ln4<0$ : le sens de l’inégalité change.
# Problème · Étude d’une fonction et calcul intégral | 8.5
## I.1 Calcul de $g(0)$ | 0.25
=> $g(0)=1-(0+1)^2e^0=1-1=0$
## I.2 Signe de $g$ | 1
- Sur $]-\infty\,,0]$, la courbe $(C_g)$ est au-dessus de l’axe des abscisses et le touche en 0.
- Sur $[0,+\infty[$, elle est en dessous de l’axe des abscisses.
=> $g(x)\ge0$ sur $]-\infty\,,0]$ et $g(x)\le0$ sur $[0,+\infty[$
## II.1.a Limite en $-\infty$ | 0.75
$4\left(\frac x2e^{\frac x2}\right)^2=4\times\frac{x^2}4e^x=x^2e^x$, donc $x+1-4\left(\frac x2e^{\frac x2}\right)^2-e^x=x+1-(x^2+1)e^x=f(x)$.
En $-\infty$ : $\frac x2e^{\frac x2}\to0$, $e^x\to0$ et $x+1\to-\infty$.
=> $\lim\limits_{x\to-\infty}f(x)=-\infty$
## II.1.b Asymptote oblique | 0.5
$f(x)-(x+1)=-4\left(\frac x2e^{\frac x2}\right)^2-e^x\to0$ en $-\infty$.
=> La droite $(D)$ d’équation $y=x+1$ est asymptote à $(C_f)$ au voisinage de $-\infty$.
## II.1.c Position de $(C_f)$ et $(D)$ | 0.25
=> $f(x)-(x+1)=-(x^2+1)e^x<0$ pour tout $x\in\mathbb R$ : $(C_f)$ est en dessous de $(D)$.
## II.2.a Limite en $+\infty$ | 0.5
$f(x)=x\left[1+\frac1x-\left(x+\frac1x\right)e^x\right]$. En $+\infty$ : $\left(x+\frac1x\right)e^x\to+\infty$, donc le crochet tend vers $-\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=-\infty$
## II.2.b Branche infinie en $+\infty$ | 0.25
=> $\frac{f(x)}x=1+\frac1x-\left(x+\frac1x\right)e^x\to-\infty$ : $(C_f)$ admet en $+\infty$ une branche parabolique de direction l’axe des ordonnées.
## II.3.a Dérivée | 0.75
$f'(x)=1-\left[2xe^x+(x^2+1)e^x\right]=1-(x^2+2x+1)e^x$
=> $f'(x)=1-(x+1)^2e^x=g(x)$
## II.3.b Variations | 0.75
D’après I.2, $f'(x)=g(x)\ge0$ sur $]-\infty\,,0]$ et $f'(x)\le0$ sur $[0,+\infty[$. De plus $f(0)=0+1-1=0$.
=> $f$ est croissante sur $]-\infty\,,0]$ et décroissante sur $[0,+\infty[$.
|~ $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| $f'(x)$ | | $+$ | $0$ | $-$ | |
| $f(x)$ | _$-\infty$ | $\nearrow$ | ^$0$ | $\searrow$ | _$-\infty$ |
## II.3.c Points d’inflexion | 0.75
$f''(x)=g'(x)$. Le graphique montre que $(C_g)$ a des tangentes horizontales en $-3$ et $-1$ : $g$ décroît jusqu’à $-3$, croît jusqu’à $-1$, puis décroît.
Par le calcul : $g'(x)=-\left[2(x+1)+(x+1)^2\right]e^x=-(x+1)(x+3)e^x$.
=> $f''$ s’annule en $-3$ et en $-1$ en changeant de signe : $(C_f)$ admet deux points d’inflexion, d’abscisses $-3$ et $-1$.
## II.4 Courbe | 1
@plot {"x":[-5,2],"y":[-4,2],"size":44,"f":[["x+1-(x*x+1)*exp(x)",[-5,2],"Cf",[1.3,-2.6]],["x+1",[-5,1],"D",[0.75,1.45]]],"p":[[0,0,""],[-1,-0.7358,""],[-3,-2.498,""]]}
La tangente est horizontale en $O$. Les points d’abscisses $-3$ et $-1$ sont les points d’inflexion.
## II.5.a Primitive et intégrale | 0.5
$H'(x)=e^x+(x-1)e^x=xe^x=h(x)$, donc $\int_{-1}^0xe^xdx=\left[(x-1)e^x\right]_{-1}^0=-1+2e^{-1}$.
=> $\int_{-1}^0xe^xdx=\frac2e-1$
## II.5.b Intégration par parties | 0.75
On pose $u(x)=x^2+1$ et $v'(x)=e^x$ : $u'(x)=2x$ et $v(x)=e^x$.
$$\int_{-1}^0(x^2+1)e^xdx=\left[(x^2+1)e^x\right]_{-1}^0-2\int_{-1}^0xe^xdx=1-\frac2e-2\left(\frac2e-1\right)$$
=> $\int_{-1}^0(x^2+1)e^xdx=3-\frac6e=3\left(1-\frac2e\right)$
## II.5.c Aire | 0.5
$(D)$ est au-dessus de $(C_f)$, et l’unité d’aire vaut $2\times2=4\,\text{cm}^2$ :
$$\mathcal A=4\int_{-1}^0\left[(x+1)-f(x)\right]dx=4\int_{-1}^0(x^2+1)e^xdx$$
=> $\mathcal A=12\left(1-\frac2e\right)\text{cm}^2\approx3{,}17\,\text{cm}^2$
