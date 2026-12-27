# Exercice 1 · Géométrie dans l’espace | 3
## 1 Équation de la sphère | 0.5
$(x-2)^2+(y-1)^2+(z-2)^2=9\iff x^2+y^2+z^2-4x-2y-4z+4+1+4-9=0$
=> $(S)$ : $x^2+y^2+z^2-4x-2y-4z=0$
## 2 Équation du plan | 0.5
$\vec u(4\,;0\,;-3)$ est normal à $(P)$ : $4x-3z+d=0$. Avec $A(-1\,;0\,;3)$ : $-4-9+d=0$, donc $d=13$.
=> $(P)$ : $4x-3z+13=0$
## 3.a Droite $(\Delta)$ | 0.5
=> $(\Delta)$ passe par $\Omega(2\,;1\,;2)$ et a pour vecteur directeur $\vec u(4\,;0\,;-3)$, normal à $(P)$ : $x=2+4t$, $y=1$, $z=2-3t$.
## 3.b Point $H$ | 0.5
$4(2+4t)-3(2-3t)+13=0\iff25t+15=0\iff t=-\frac35$
=> $H\left(-\frac25\,;1\,;\frac{19}5\right)$
## 4.a Distance du centre au plan | 0.25
=> $d(\Omega,(P))=\frac{|8-6+13|}{\sqrt{16+9}}=\frac{15}5=3$
## 4.b Plan tangent | 0.75
$d(\Omega,(P))=3=R$, donc $(P)$ est tangent à $(S)$. Le point de contact est le projeté orthogonal de $\Omega$ sur $(P)$.
=> $(P)$ est tangent à $(S)$ au point $H\left(-\frac25\,;1\,;\frac{19}5\right)$.
# Exercice 2 · Nombres complexes | 3
## 1 Équation $z^2-2\sqrt2z+4=0$ | 0.75
$\Delta=8-16=-8=(2i\sqrt2)^2$
=> $z_1=\sqrt2-i\sqrt2$ et $z_2=\sqrt2+i\sqrt2$
## 2.a Forme trigonométrique de $a$ | 0.25
$|a|=\sqrt2\times\sqrt2=2$ et $a=2\left(\frac{\sqrt2}2-\frac{\sqrt2}2i\right)$.
=> $a=2\left(\cos\left(-\frac\pi4\right)+i\sin\left(-\frac\pi4\right)\right)$
## 2.b Affixe de $B$ | 0.5
$b=e^{i\frac\pi3}a=2e^{i\left(\frac\pi3-\frac\pi4\right)}=2e^{i\frac\pi{12}}$
=> $b=2\left(\cos\frac\pi{12}+i\sin\frac\pi{12}\right)$
## 3.a Calcul de $b^2-c^2$ | 0.5
$b^2=4\left(\cos\frac\pi6+i\sin\frac\pi6\right)=2\sqrt3+2i$ et $c^2=(1+i)^2=2i$.
=> $b^2-c^2=2\sqrt3$
## 3.b Distance $OD$ | 0.5
La translation de vecteur $\overrightarrow{OC}$ envoie $B$ sur $D$ : $d=b+c$.
=> $OD=|d|=|b+c|$
## 3.c Produit $OD\times BC$ | 0.5
$BC=|c-b|=|b-c|$, donc $OD\times BC=|b+c|\times|b-c|=|(b+c)(b-c)|=|b^2-c^2|$.
=> $OD\times BC=2\sqrt3$
# Exercice 3 · Calcul des probabilités | 3
## 1 $p(A)$, $p(B)$ et $p(C)$ | 1.5
Tirage simultané de 2 boules parmi 12 : $\operatorname{card}\Omega=C_{12}^2=66$. L’urne contient 3 boules portant 1 (rouges) et 9 boules portant 2 (3 rouges, 6 vertes).
- $A$ : deux « 1 » ou deux « 2 », $C_3^2+C_9^2=3+36=39$.
- $B$ : une rouge et une verte, $C_6^1\times C_6^1=36$.
- $C$ : somme égale à 3, donc un « 1 » et un « 2 », $C_3^1\times C_9^1=27$.
=> $p(A)=\frac{39}{66}=\frac{13}{22}$ ; $p(B)=\frac{36}{66}=\frac6{11}$ ; $p(C)=\frac{27}{66}=\frac9{22}$
? Vérifie : la somme vaut 3 quand les nombres sont différents, donc $C=\overline A$ et $p(A)+p(C)=1$.
## 2.a $p(A\cap B)$ | 0.5
Deux couleurs différentes et le même nombre : une rouge portant 2 et une verte portant 2, soit $3\times6=18$ tirages.
=> $p(A\cap B)=\frac{18}{66}=\frac3{11}$
## 2.b Indépendance | 0.5
$p(A)\times p(B)=\frac{13}{22}\times\frac6{11}=\frac{39}{121}$ et $p(A\cap B)=\frac3{11}=\frac{33}{121}$.
=> $p(A\cap B)\ne p(A)\times p(B)$ : les événements $A$ et $B$ ne sont pas indépendants.
## 3 Probabilité conditionnelle | 0.5
=> $p_B(A)=\frac{p(A\cap B)}{p(B)}=\frac{3/11}{6/11}=\frac12$
# Exercice 4 · Calcul intégral | 2
## 1.a Primitive | 0.5
=> $H'(x)=e^x+xe^x=(x+1)e^x=h(x)$ : $H$ est une primitive de $h$ sur $\mathbb R$.
## 1.b Intégrale | 0.5
=> $\int_0^1(x+1)e^xdx=\left[xe^x\right]_0^1=e$
## 2 Intégration par parties | 1
On pose $u(x)=x^2+2x-1$ et $v'(x)=e^x$ : $u'(x)=2(x+1)$ et $v(x)=e^x$.
$$\int_0^1(x^2+2x-1)e^xdx=\left[(x^2+2x-1)e^x\right]_0^1-2\int_0^1(x+1)e^xdx=(2e+1)-2e$$
=> $\int_0^1(x^2+2x-1)e^xdx=1$
# Problème · Étude d’une fonction et suite | 9
## I.1 Calcul de $g(1)$ | 0.25
=> $g(1)=1-1-0+0=0$
## I.2 Signe de $g$ | 0.5
D’après le tableau, $g$ est strictement croissante sur $]0,+\infty[$, et $g(1)=0$.
=> $g(x)\le0$ sur $]0,1]$ et $g(x)\ge0$ sur $[1,+\infty[$
## II.1.a Limite en $+\infty$ | 0.5
$\frac1{2x^2}\to0$ et $\frac{\ln x}x\to0$, donc $\left(\frac{\ln x}x\right)^2\to0$. De plus $x-\frac12\to+\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$
## II.1.b Asymptote oblique | 0.5
$f(x)-\left(x-\frac12\right)=\frac1{2x^2}+\left(\frac{\ln x}x\right)^2\to0$ en $+\infty$.
=> La droite $(D)$ d’équation $y=x-\frac12$ est asymptote à $(C)$ au voisinage de $+\infty$.
## II.1.c Position de $(C)$ et $(D)$ | 0.25
=> $\frac1{2x^2}+\left(\frac{\ln x}x\right)^2>0$ pour tout $x>0$ : $(C)$ est toujours au-dessus de $(D)$.
## II.2 Limite en $0^+$ | 0.75
$\frac1{2x^2}\to+\infty$. De plus $\frac{\ln x}x=\frac1x\times\ln x\to-\infty$, donc $\left(\frac{\ln x}x\right)^2\to+\infty$.
=> $\lim\limits_{x\to0^+}f(x)=+\infty$ : la droite $x=0$ est asymptote verticale à $(C)$.
## II.3.a Dérivée | 1
$\left(\frac{\ln x}x\right)'=\frac{1-\ln x}{x^2}$, donc :
$$f'(x)=1-\frac1{x^3}+2\times\frac{\ln x}x\times\frac{1-\ln x}{x^2}=\frac{x^3-1+2\ln x-2\ln^2x}{x^3}$$
=> $f'(x)=\frac{g(x)}{x^3}$
## II.3.b Sens de variation | 0.5
=> $x^3>0$, donc $f'(x)$ a le signe de $g(x)$ : $f$ est décroissante sur $]0,1]$ et croissante sur $[1,+\infty[$.
## II.3.c Tableau de variations | 0.5
$f(1)=1-\frac12+\frac12+0=1$
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $f'(x)$ | // | $-$ | $0$ | $+$ | |
| $f(x)$ | //^$+\infty$ | $\searrow$ | _$1$ | $\nearrow$ | ^$+\infty$ |
## II.4 Courbe | 1
@plot {"x":[-1,6],"y":[-1,6],"size":46,"f":[["x-0.5+1/(2*x*x)+(log(x)/x)**2",[0.05,6],"C",[0.95,4.2]],["x-0.5",[-0.5,6],"D",[5.6,4.6]]],"p":[[1,1,""]]}
La tangente est horizontale au point $(1\,;1)$. $(C)$ reste au-dessus de $(D)$.
## III.1.a Calcul de $h(1)$ | 0.25
=> $h(1)=f(1)-1=0$
## III.1.b Signe de $h$ | 0.75
Sur le graphique, $(C_h)$ est au-dessus de l’axe des abscisses sur $]0,1]$ et en dessous sur $[1,+\infty[$.
=> $h(x)\ge0$ sur $]0,1]$ et $h(x)\le0$ sur $[1,+\infty[$. Donc $f(x)\le x$ pour tout $x\in[1,+\infty[$.
## III.2.a Encadrement de $u_n$ | 0.75
**Initialisation.** $u_0=e$ et $1\le e\le e$.
**Hérédité.** Si $1\le u_n\le e$, alors $f(1)\le f(u_n)\le f(e)$, car $f$ est croissante sur $[1,+\infty[$. Or $f(1)=1$, et $f(e)\le e$ d’après III.1.b. Donc $1\le u_{n+1}\le e$.
=> Pour tout $n\in\mathbb N$ : $1\le u_n\le e$
## III.2.b Monotonie | 0.75
=> $u_n\in[1,+\infty[$, donc $u_{n+1}=f(u_n)\le u_n$ : la suite $(u_n)$ est décroissante.
## III.2.c Convergence et limite | 0.75
$(u_n)$ est décroissante et minorée par 1, donc elle converge vers un réel $\ell\in[1,e]$. $f$ est continue sur $[1,e]$ et $f([1,e])\subset[1,e]$, donc $f(\ell)=\ell$, soit $h(\ell)=0$.
D’après le graphique, $(C_h)$ coupe l’axe des abscisses seulement au point d’abscisse 1.
=> $\lim\limits_{n\to+\infty}u_n=1$
