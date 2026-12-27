# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Point et vecteur normal | 0.5
$1+0-1=0$, donc $A\in(P)$. Les coefficients de $x+0y+z-1=0$ donnent un vecteur normal.
=> $A(1,1,0)\in(P)$ et $\vec n(1,0,1)$ est normal à $(P)$.
## 1.b Droite $(\Omega A)$ | 0.5
=> $\overrightarrow{\Omega A}(2,0,2)=2\,\vec n$ : la droite $(\Omega A)$ est perpendiculaire au plan $(P)$.
## 2.a Sphère $(S)$ | 0.5
On complète les carrés : $(x+1)^2-1+(y-1)^2-1+(z+2)^2-4-3=0$, donc $(x+1)^2+(y-1)^2+(z+2)^2=9=3^2$.
=> $(S)$ est la sphère de centre $\Omega(-1,1,-2)$ et de rayon $R=3$.
## 2.b Intersection de $(P)$ et $(S)$ | 0.5
$$d(\Omega,(P))=\frac{|-1-2-1|}{\sqrt{1+1}}=\frac{4}{\sqrt2}=2\sqrt2<3$$
Donc $(P)$ coupe $(S)$ suivant un cercle. Son centre est le projeté orthogonal de $\Omega$ sur $(P)$. C’est $A$, car $A\in(P)$ et $(\Omega A)\perp(P)$.
=> Le cercle a pour centre $A$ et pour rayon $r=\sqrt{R^2-d^2}=\sqrt{9-8}=1$.
## 3.a Point $A$ et plan $(Q_m)$ | 0.25
=> $1+1+m\times0-2=0$ : $A\in(Q_m)$ pour tout $m\in\mathbb R$.
## 3.b Plans perpendiculaires | 0.5
$\vec n_m(1,1,m)$ est normal à $(Q_m)$. $(Q_m)\perp(P)\iff\vec n_m\cdot\vec n=0\iff1+m=0$.
=> $m=-1$
## 3.c Cercle de centre $A$ | 0.25
Un tel cercle existe seulement si $(\Omega A)\perp(Q_m)$, donc si $\vec n_m(1,1,m)$ et $\overrightarrow{\Omega A}(2,0,2)$ sont colinéaires. C’est impossible : la deuxième coordonnée vaut $1$ pour l’un et $0$ pour l’autre.
=> Non, aucun plan $(Q_m)$ ne coupe $(S)$ suivant un cercle de centre $A$.
# Exercice 2 · Nombres complexes | 4
## I.1 Discriminant | 0.25
=> $\Delta=(-4)^2-4\times9=-20=\left(2i\sqrt5\right)^2$
## I.2 Solutions | 0.5
=> $z_1=\frac{4+2i\sqrt5}{2}=2+i\sqrt5$ et $z_2=\frac{4-2i\sqrt5}{2}=2-i\sqrt5$
## II.1.a Module de $a$ | 0.25
=> $|a|=\sqrt{2^2+(\sqrt5)^2}=\sqrt9=3$
## II.1.b Triangle $OAB$ | 0.25
=> $b=\bar a$, donc $OB=|b|=|a|=OA=3$ : $OAB$ est isocèle en $O$.
## II.2.a Quotient | 0.5
$a-c=\sqrt5+i\sqrt5$ et $b-c=\sqrt5-i\sqrt5$.
=> $\frac{a-c}{b-c}=\frac{1+i}{1-i}=\frac{(1+i)^2}{2}=\frac{2i}{2}=i$
## II.2.b Nature de $ABC$ | 0.5
$\frac{CA}{CB}=|i|=1$ et $\left(\overrightarrow{CB},\overrightarrow{CA}\right)\equiv\arg(i)\equiv\frac\pi2\ [2\pi]$.
=> $ABC$ est rectangle et isocèle en $C$.
## II.3.a Affixe de $D$ | 0.5
$\overrightarrow{BD}=\overrightarrow{CA}$, donc $d-b=a-c$.
=> $d=a+b-c=4-(2-\sqrt5)=2+\sqrt5$
## II.3.b Carré $ADBC$ | 0.5
$\overrightarrow{BD}=\overrightarrow{CA}$, donc $ADBC$ est un parallélogramme. Les côtés $[CA]$ et $[CB]$ sont perpendiculaires et de même longueur d’après 2.b.
=> $ADBC$ est un carré.
## II.4.a Module de $x_n$ | 0.25
=> $x_n\overline{x_n}=|x_n|^2=\left(\frac{|a|}{3}\right)^{2n}=1$
## II.4.b Partie réelle de $y_n$ | 0.5
$$y_n+\overline{y_n}=\frac{1}{1-x_n}+\frac{1}{1-\overline{x_n}}=\frac{2-(x_n+\overline{x_n})}{1-(x_n+\overline{x_n})+x_n\overline{x_n}}=\frac{2-(x_n+\overline{x_n})}{2-(x_n+\overline{x_n})}=1$$
Or $y_n+\overline{y_n}=2\,\mathrm{Re}(y_n)$.
=> $\mathrm{Re}(y_n)=\frac12$
# Exercice 3 · Probabilités | 2
## 1 Nombre de tirages | 0.25
Tirage successif et sans remise de 3 boules parmi 8 : ce sont des arrangements.
=> $\mathrm{card}\,\Omega=A_8^3=8\times7\times6=336$
## 2 Trois boules blanches | 0.5
=> $p(A)=\frac{A_4^3}{336}=\frac{24}{336}=\frac{1}{14}$
## 3 Trois boules de même couleur | 0.75
Trois blanches ou trois noires (il n’y a qu’une boule verte) :
=> $p(B)=\frac{A_4^3+A_3^3}{336}=\frac{24+6}{336}=\frac{30}{336}=\frac{5}{56}$
## 4 Au moins deux couleurs différentes | 0.5
? « Au moins deux couleurs » est le contraire de « une seule couleur ».
=> $p(C)=1-p(B)=1-\frac{5}{56}=\frac{51}{56}$
# Problème · Fonctions, suite et intégrale | 11
## I.1.a Lecture de la figure | 0.5
Sur $]-1,+\infty[$, la courbe $(\mathcal C_g)$ est au-dessous de $(\mathcal C_h)$, qui est au-dessous de la droite $y=x$. Les trois se touchent seulement en $O$.
=> $\frac{x}{1+x}\le\ln(1+x)\le x$ pour tout $x\in\ ]-1,+\infty[$
## I.1.b Une inégalité | 0.25
On multiplie $\frac{x}{1+x}\le\ln(1+x)$ par $1+x>0$.
=> $(1+x)\ln(1+x)-x\ge0$ pour tout $x\in\ ]-1,+\infty[$
## I.1.c Avec $e^x$ | 0.5
Pour tout $x\in\mathbb R$, $e^x>0$, donc $e^x\in\ ]-1,+\infty[$. On remplace $x$ par $e^x$ dans I.1.b : $(1+e^x)\ln(1+e^x)-e^x\ge0$.
=> $e^x-(1+e^x)\ln(1+e^x)\le0$ pour tout $x\in\mathbb R$
## I.2.a Encadrement de $u_n$ | 0.5
**Initialisation.** $u_0=1$, donc $0<u_0\le1$.
**Hérédité.** Supposons $0<u_n\le1$. Alors $u_n>0$ et $1+u_n>0$, donc $u_{n+1}=\frac{u_n}{1+u_n}>0$. De plus $u_n<1+u_n$, donc $u_{n+1}<1$.
=> Pour tout $n\in\mathbb N$ : $0<u_n\le1$
## I.2.b Suite décroissante | 0.5
D’après I.1.a avec $x=u_n$ : $\frac{u_n}{1+u_n}\le\ln(1+u_n)\le u_n$.
=> $u_{n+1}=\frac{u_n}{1+u_n}\le u_n$ : la suite $(u_n)$ est décroissante.
## I.2.c Convergence | 0.25
=> $(u_n)$ est décroissante et minorée par $0$ : elle converge.
## I.2.d Limite | 0.75
$g$ est continue sur $[0,1]$, $g([0,1])=\left[0,\frac12\right]\subset[0,1]$, $u_0\in[0,1]$ et $(u_n)$ converge. Sa limite $\ell$ vérifie $g(\ell)=\ell$ :
$$\frac{\ell}{1+\ell}=\ell\iff\ell=\ell+\ell^2\iff\ell=0$$
=> $\lim\limits_{n\to+\infty}u_n=0$
## II.1.a Valeur en 0 et signe | 0.5
$f(0)=e^0\ln(1+e^0)=\ln2$. Pour tout $x$, $1+e^x>1$, donc $\ln(1+e^x)>0$, et $e^{-x}>0$.
=> $f(0)=\ln2$ et $f(x)>0$ pour tout $x\in\mathbb R$
## II.1.b Limite en $-\infty$ | 0.5
On pose $X=e^x$ : quand $x\to-\infty$, $X\to0^+$ et $f(x)=\frac{\ln(1+X)}{X}\to1$.
=> $\lim\limits_{x\to-\infty}f(x)=1$ : la droite $y=1$ est asymptote horizontale au voisinage de $-\infty$.
## II.1.c Limite en $+\infty$ | 0.5
$\ln(1+e^x)=\ln\left[e^x(1+e^{-x})\right]=x+\ln(1+e^{-x})$, donc $f(x)=xe^{-x}+e^{-x}\ln(1+e^{-x})$. Or $xe^{-x}\to0$ et $e^{-x}\to0$.
=> $\lim\limits_{x\to+\infty}f(x)=0$ : l’axe des abscisses est asymptote horizontale au voisinage de $+\infty$.
## II.2.a Dérivée | 0.5
=> $f'(x)=-e^{-x}\ln(1+e^x)+e^{-x}\times\frac{e^x}{1+e^x}=\frac{1}{1+e^x}-e^{-x}\ln(1+e^x)$
## II.2.b Autre écriture | 0.5
=> $f'(x)=\frac{1}{1+e^x}-\frac{\ln(1+e^x)}{e^x}=\frac{e^x-(1+e^x)\ln(1+e^x)}{e^x(1+e^x)}$
## II.2.c Monotonie | 0.5
Le dénominateur est strictement positif. D’après I.1.c, le numérateur est négatif. Il ne s’annule jamais, car sur la figure l’égalité n’a lieu qu’en $0$ et $e^x\ne0$.
=> $f'(x)<0$ : $f$ est strictement décroissante sur $\mathbb R$.
## II.3.a Tangente en 0 | 0.5
$f'(0)=\frac12-\ln2$ et $f(0)=\ln2$.
=> $(T):\ y=\left(\frac12-\ln2\right)x+\ln2$
## II.3.b Point de la tangente | 0.25
=> Pour $x=1$ : $y=\frac12-\ln2+\ln2=\frac12$, donc $A\left(1,\frac12\right)\in(T)$.
## II.3.c Construction | 0.75
@plot {"x":[-4,5],"y":[-1,2],"size":56,"f":[["exp(-x)*log(1+exp(x))",[-4,5],"Cf",[-3.6,0.72]],["(0.5-log(2))*x+log(2)",[-3.2,4.2],"T",[-2.9,1.4]],["1",[-4,0.5],"y = 1",[0.6,0.98]]],"p":[[0,0.6931,"ln 2"],[1,0.5,"A"]]}
## II.4.a Fonction réciproque | 0.5
$f$ est continue et strictement décroissante sur $\mathbb R$, donc elle admet une fonction réciproque définie sur $J=f(\mathbb R)$.
=> $J=\left]\lim\limits_{+\infty}f\,;\lim\limits_{-\infty}f\right[=\ ]0,1[$
## II.4.b Dérivée de $f^{-1}$ | 0.5
$f(0)=\ln2$, donc $f^{-1}(\ln2)=0$. $f$ est dérivable en $0$ et $f'(0)=\frac12-\ln2\ne0$, donc $f^{-1}$ est dérivable en $\ln2$.
=> $\left(f^{-1}\right)'(\ln2)=\frac{1}{f'(0)}=\frac{1}{\frac12-\ln2}=\frac{2}{1-2\ln2}$
## II.5.a Autre écriture | 0.25
=> On multiplie par $e^{-x}$ : $\frac{1}{1+e^x}=\frac{e^{-x}}{e^{-x}+1}$
## II.5.b Première intégrale | 0.5
? $\frac{e^{-x}}{1+e^{-x}}$ est de la forme $-\frac{u'}{u}$ avec $u=1+e^{-x}$.
=> $\int_0^\lambda\frac{dx}{1+e^x}=\left[-\ln(1+e^{-x})\right]_0^\lambda=\ln2-\ln(1+e^{-\lambda})$
## II.5.c Deuxième intégrale | 0.5
D’après 2.a, $f(x)=\frac{1}{1+e^x}-f'(x)$, et $\int_0^\lambda f'(x)\,dx=f(\lambda)-f(0)$.
=> $\int_0^\lambda f(x)\,dx=\ln2-f(\lambda)+\int_0^\lambda\frac{dx}{1+e^x}$
## II.5.d Aire | 0.5
$f(x)>0$, donc $A_\lambda=\int_0^\lambda f(x)\,dx$.
=> $A_\lambda=2\ln2-f(\lambda)-\ln(1+e^{-\lambda})$ unités d’aire
## II.5.e Limite de l’aire | 0.5
Quand $\lambda\to+\infty$ : $f(\lambda)\to0$ et $\ln(1+e^{-\lambda})\to\ln1=0$.
=> $\lim\limits_{\lambda\to+\infty}A_\lambda=2\ln2$
