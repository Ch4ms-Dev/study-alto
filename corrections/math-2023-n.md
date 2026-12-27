# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.25
$\overrightarrow{AB}(2,0,-2)$ et $\overrightarrow{AC}(2,4,-4)$.
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=8\vec i+4\vec j+8\vec k=4(2\vec i+\vec j+2\vec k)$
## 1.b Aire de $ABC$ et distance | 0.5
$\left\|\overrightarrow{AB}\wedge\overrightarrow{AC}\right\|=4\sqrt{4+1+4}=12$ et $AC=\sqrt{4+16+16}=6$.
=> Aire de $ABC$ : $\frac12\times12=6$ ; $d(B,(AC))=\frac{\left\|\overrightarrow{AB}\wedge\overrightarrow{AC}\right\|}{AC}=\frac{12}{6}=2$
## 2.a Vecteur $\overrightarrow{D\Omega}$ | 0.25
$D$ est le milieu de $[AC]$ : $D(1,3,2)$.
=> $\overrightarrow{D\Omega}(2,1,2)=\frac14\left(\overrightarrow{AB}\wedge\overrightarrow{AC}\right)$
## 2.b Distance de $\Omega$ au plan $(ABC)$ | 0.5
$D\in(AC)\subset(ABC)$ et $\overrightarrow{D\Omega}$ est normal à $(ABC)$. Donc $D$ est le projeté orthogonal de $\Omega$ sur $(ABC)$.
=> $d(\Omega,(ABC))=D\Omega=\sqrt{4+1+4}=3$
## 3.a Centre et rayon de $(S)$ | 0.5
$(x-3)^2-9+(y-4)^2-16+(z-4)^2-16+32=0$, donc $(x-3)^2+(y-4)^2+(z-4)^2=9$.
=> $(S)$ a pour centre $\Omega(3,4,4)$ et pour rayon $R=3$.
## 3.b Plan tangent | 0.5
=> $d(\Omega,(ABC))=3=R$ : $(ABC)$ est tangent à $(S)$ au point $D(1,3,2)$, projeté de $\Omega$.
## 4 Plans $(Q_1)$ et $(Q_2)$ | 0.5
Un plan parallèle à $(ABC)$ a une équation de la forme $2x+y+2z+d=0$. Le cercle a pour rayon $\sqrt5$, donc la distance de $\Omega$ au plan vaut $\sqrt{R^2-5}=\sqrt{9-5}=2$.
$$\frac{|6+4+8+d|}{3}=2\iff|18+d|=6\iff d=-12\ \text{ ou }\ d=-24$$
=> $(Q_1):2x+y+2z-12=0$ et $(Q_2):2x+y+2z-24=0$
# Exercice 2 · Nombres complexes | 3
## 1 Forme trigonométrique | 0.25
=> $|a|=\sqrt{2+2}=2$, donc $a=2\left(\cos\frac\pi4+i\sin\frac\pi4\right)$
## 2.a Calcul de $b-d$ | 0.25
=> $b-d=1+\sqrt2+i-2i=1+\sqrt2-i=\bar b=c$
## 2.b Points alignés | 0.5
$b-a=1+i(1-\sqrt2)$, donc $(\sqrt2+1)(b-a)=\sqrt2+1+i(1-2)=\sqrt2+1-i=b-d$.
=> $\overrightarrow{DB}=(\sqrt2+1)\overrightarrow{AB}$ : les vecteurs sont colinéaires, donc $A$, $B$ et $D$ sont alignés.
## 3.a Produit $ac$ | 0.25
=> $ac=\sqrt2(1+i)(1+\sqrt2-i)=\sqrt2\left(2+\sqrt2+i\sqrt2\right)=2\sqrt2+2+2i=2b$
## 3.b Argument de $b$ | 0.5
$\arg(a)+\arg(c)\equiv\arg(2b)\ [2\pi]$. Or $\arg(a)\equiv\frac\pi4$, $c=\bar b$ donc $\arg(c)\equiv-\arg(b)$, et $\arg(2b)\equiv\arg(b)$.
=> $\frac\pi4-\arg(b)\equiv\arg(b)\ [2\pi]$, donc $2\arg(b)\equiv\frac\pi4\ [2\pi]$
## 4.a Rotation $R$ | 0.25
=> $z'=e^{i\frac\pi4}z$ et $a=2e^{i\frac\pi4}$, donc $z'=\frac12az$
## 4.b Images de $C$ et de $A$ | 0.5
$\frac12ac=\frac12\times2b=b$ et $\frac12a\times a=\frac12\left(2e^{i\frac\pi4}\right)^2=2e^{i\frac\pi2}=2i=d$.
=> $R(C)=B$ et $R(A)=D$
## 4.c Angle $\left(\overrightarrow{AC},\overrightarrow{AB}\right)$ | 0.5
On utilise les questions précédentes : $b-a=\frac{b-d}{\sqrt2+1}=(\sqrt2-1)\,c$.
D’autre part $c-a$ se calcule avec la rotation : $b-d=\frac12a(c-a)$ car $R(C)=B$ et $R(A)=D$. Donc $c-a=\frac{2(b-d)}{a}=\frac{2c}{a}$.
$$\frac{b-a}{c-a}=(\sqrt2-1)\,c\times\frac{a}{2c}=\left(\frac{\sqrt2-1}{2}\right)a$$
$\frac{\sqrt2-1}{2}>0$, donc l’argument du quotient est celui de $a$.
=> $\left(\overrightarrow{AC},\overrightarrow{AB}\right)\equiv\arg\left(\frac{b-a}{c-a}\right)\equiv\frac\pi4\ [2\pi]$
# Exercice 3 · Probabilités | 3
? Après le premier tirage, $U_2$ contient 6 boules : ses 5 boules et la boule qui porte $a$. Fais un arbre avec $a$ puis $b$.
| $a$ | $p(a)$ | Contenu de $U_2$ | $p(b=0)$ | $p(b=1)$ | $p(b=2)$ |
| $0$ | $\frac26$ | 0, 1, 1, 1, 2, 2 | $\frac16$ | $\frac36$ | $\frac26$ |
| $1$ | $\frac36$ | 1, 1, 1, 1, 2, 2 | $0$ | $\frac46$ | $\frac26$ |
| $2$ | $\frac16$ | 1, 1, 1, 2, 2, 2 | $0$ | $\frac36$ | $\frac36$ |
## 1.a Événement $A$ | 0.5
=> $p(A)=\frac36=\frac12$
## 1.b Événement $B$ | 0.5
$ab=2$ si $(a,b)=(1,2)$ ou $(a,b)=(2,1)$.
=> $p(B)=\frac36\times\frac26+\frac16\times\frac36=\frac16+\frac1{12}=\frac14$
## 2 Probabilité conditionnelle | 0.75
$A\cap B$ : $a=1$ et $b=2$, donc $p(A\cap B)=\frac16$.
=> $p(A/B)=\frac{p(A\cap B)}{p(B)}=\frac{1/6}{1/4}=\frac23$
## 3.a Calcul de $p(X=0)$ | 0.25
Si $a\ne0$, on ne peut pas tirer $b=0$. Donc $ab=0$ équivaut à $a=0$.
=> $p(X=0)=\frac26=\frac13$
## 3.b Loi de $X$ | 0.5
$p(X=1)=\frac36\times\frac46=\frac13$ ; $p(X=2)=p(B)=\frac14$ ; $p(X=4)=\frac16\times\frac36=\frac1{12}$.
| $x_i$ | $0$ | $1$ | $2$ | $4$ |
| $p(X=x_i)$ | $\frac13$ | $\frac13$ | $\frac14$ | $\frac1{12}$ |
Vérification : $\frac4{12}+\frac4{12}+\frac3{12}+\frac1{12}=1$.
## 3.c Événements $M$ et $N$ | 0.5
=> $p(M)=p(X=2)+p(X=4)=\frac14+\frac1{12}=\frac13$ et $p(N)=p(X=1)=\frac13$ : $M$ et $N$ sont équiprobables.
# Problème · Fonction, intégrale et suite | 11
## 1.a Autre écriture | 0.25
=> $f(x)=2-\frac2x+1-2\ln x+(\ln x)^2=\frac{3x-2-2x\ln x+x(\ln x)^2}{x}$
## 1.b Deux limites | 0.5
On pose $t=\sqrt x$, donc $x=t^2$ et $\ln x=2\ln t$.
=> $x(\ln x)^2=4(t\ln t)^2\to0$ quand $x\to0^+$, car $t\ln t\to0$.
=> $\frac{(\ln x)^2}{x}=4\left(\frac{\ln t}{t}\right)^2\to0$ quand $x\to+\infty$, car $\frac{\ln t}{t}\to0$.
## 1.c Limite en $0^+$ | 0.5
$x\ln x\to0$ et $x(\ln x)^2\to0$, donc le numérateur tend vers $-2$. Le dénominateur $x$ tend vers $0^+$.
=> $\lim\limits_{x\to0^+}f(x)=-\infty$ : la droite $x=0$ est asymptote verticale à $(\mathcal C_f)$.
## 1.d Limite et branche infinie en $+\infty$ | 0.75
$\frac2x\to0$ et $(1-\ln x)^2\to+\infty$, donc $\lim\limits_{x\to+\infty}f(x)=+\infty$.
$$\frac{f(x)}{x}=\frac3x-\frac2{x^2}-2\,\frac{\ln x}{x}+\frac{(\ln x)^2}{x}\longrightarrow0$$
=> $(\mathcal C_f)$ admet une branche parabolique de direction l’axe des abscisses au voisinage de $+\infty$.
## 2 Dérivée | 0.5
=> $f'(x)=\frac2{x^2}-\frac2x(1-\ln x)=\frac{2(1-x+x\ln x)}{x^2}$
## 3.a Variations de $f$ | 0.5
D’après le tableau, $f'$ a pour minimum $0$, atteint seulement en $1$ : sur $]\beta,+\infty[$, $f'$ décroît vers $0$ sans l’atteindre. Donc $f'(x)>0$ pour $x\ne1$ et $f'(1)=0$.
=> $f$ est strictement croissante sur $]0,+\infty[$.
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $f'(x)$ | // | $+$ | $0$ | $+$ | |
| $f(x)$ | // _$-\infty$ | $\nearrow$ | $1$ | $\nearrow$ | ^$+\infty$ |
## 3.b Signe de $f''$ | 0.5
$f''$ est la dérivée de $f'$ : elle est négative où $f'$ décroît et positive où $f'$ croît.
|~ $x$ | $0$ | | $1$ | | $\beta$ | | $+\infty$ |
| $f''(x)$ | // | $-$ | $0$ | $+$ | $0$ | $-$ | |
## 3.c Concavité | 1
=> $(\mathcal C_f)$ est concave sur $]0,1]$ et sur $[\beta,+\infty[$, et convexe sur $[1,\beta]$. $f''$ s’annule en changeant de signe en $1$ et en $\beta$ : ce sont les abscisses des deux points d’inflexion.
## 4.a Signe de $g$ | 0.5
=> $g(x)\le0$ sur $]0,\alpha]$ et sur $[1,+\infty[$ ; $g(x)\ge0$ sur $[\alpha,1]$.
## 4.b Position relative | 0.5
$g(x)=f(x)-x$ : son signe donne la position de $(\mathcal C_f)$ par rapport à $(\Delta)$.
=> $(\Delta)$ est au-dessous de $(\mathcal C_f)$ sur $[\alpha,1]$, et au-dessus sur $]0,\alpha]$ et $[1,+\infty[$.
## 5 Construction | 1.5
La tangente au point $(1,1)$ est horizontale, car $f'(1)=0$.
@plot {"x":[-1,8],"y":[-3,4],"size":64,"f":[["2-2/x+(1-log(x))**2",[0.2,8],"Cf",[7,2.75]],["x",[-1,4],"Δ",[3.3,3.7]]],"p":[[0.3,0.3,""],[1,1,"1"],[4.9,1.94,"β"]]}
## 6.a Primitive | 0.5
=> $(2x-x\ln x)'=2-\ln x-1=1-\ln x$
## 6.b Intégration par parties | 1
On pose $u(x)=1-\ln x$ et $v'(x)=1-\ln x$, donc $u'(x)=-\frac1x$ et $v(x)=2x-x\ln x$.
$$\int_\alpha^1(1-\ln x)^2dx=\Big[(1-\ln x)(2x-x\ln x)\Big]_\alpha^1+\int_\alpha^1(2-\ln x)\,dx$$
$\int_\alpha^1(2-\ln x)\,dx=\int_\alpha^1dx+\int_\alpha^1(1-\ln x)\,dx=\Big[3x-x\ln x\Big]_\alpha^1=3-3\alpha+\alpha\ln\alpha$.
$$=2-\alpha\left(2-3\ln\alpha+(\ln\alpha)^2\right)+3-3\alpha+\alpha\ln\alpha=5-5\alpha+4\alpha\ln\alpha-\alpha(\ln\alpha)^2$$
=> $\int_\alpha^1(1-\ln x)^2dx=5(1-\alpha)+\alpha(4-\ln\alpha)\ln\alpha$
## 6.c Aire | 0.75
Sur $[\alpha,1]$, $f(x)\ge x>0$, donc l’aire vaut $\int_\alpha^1f(x)\,dx$. De plus $\int_\alpha^1\left(2-\frac2x\right)dx=\Big[2x-2\ln x\Big]_\alpha^1=2(1-\alpha)+2\ln\alpha$.
=> $\mathcal A=7(1-\alpha)+2\ln\alpha+\alpha(4-\ln\alpha)\ln\alpha$ en $\mathrm{cm}^2$
## 7.a Encadrement de $u_n$ | 0.5
**Initialisation.** $u_0\in\ ]\alpha,1[$.
**Hérédité.** Si $\alpha<u_n<1$, comme $f$ est strictement croissante : $f(\alpha)<f(u_n)<f(1)$. Or $f(\alpha)=\alpha$ et $f(1)=1$, donc $\alpha<u_{n+1}<1$.
=> Pour tout $n\in\mathbb N$ : $\alpha<u_n<1$
## 7.b Suite croissante | 0.5
=> D’après 4.b, $f(x)\ge x$ sur $[\alpha,1]$. Comme $u_n\in[\alpha,1]$ : $u_{n+1}=f(u_n)\ge u_n$, donc $(u_n)$ est croissante.
## 7.c Convergence et limite | 0.75
$(u_n)$ est croissante et majorée par $1$ : elle converge vers $\ell$. $f$ est continue sur $[\alpha,1]$ et $f([\alpha,1])=[\alpha,1]$, donc $f(\ell)=\ell$, soit $g(\ell)=0$ : $\ell=\alpha$ ou $\ell=1$.
Or $(u_n)$ est croissante, donc $\ell\ge u_0>\alpha$.
=> $\lim\limits_{n\to+\infty}u_n=1$
