# Exercice 1 · Suites numériques | 2.5
## 1 Vérification et $u_n<3$ | 0.75
$$u_{n+1}-3=\frac{3+u_n-3(5-u_n)}{5-u_n}=\frac{4u_n-12}{5-u_n}=\frac{4(u_n-3)}{2+(3-u_n)}$$
**Initialisation.** $u_0=2<3$.
**Hérédité.** Si $u_n<3$, alors $u_n-3<0$ et $2+(3-u_n)>0$, donc $u_{n+1}-3<0$.
=> Pour tout $n\in\mathbb N$ : $u_n<3$
## 2.a Suite géométrique $(v_n)$ | 0.75
$u_{n+1}-1=\frac{3+u_n-5+u_n}{5-u_n}=\frac{2(u_n-1)}{5-u_n}$ et $3-u_{n+1}=\frac{4(3-u_n)}{5-u_n}$, donc :
$$v_{n+1}=\frac{u_{n+1}-1}{3-u_{n+1}}=\frac{2(u_n-1)}{4(3-u_n)}=\frac12v_n$$
De plus $v_0=\frac{2-1}{3-2}=1$.
=> $(v_n)$ est géométrique de raison $\frac12$ et $v_n=\left(\frac12\right)^n$.
## 2.b Expression de $u_n$ | 0.5
$v_n(3-u_n)=u_n-1\iff3v_n+1=u_n(1+v_n)$, et $1+v_n\ne0$.
=> $u_n=\frac{1+3v_n}{1+v_n}=\frac{1+3\left(\frac12\right)^n}{1+\left(\frac12\right)^n}$
## 2.c Limite | 0.5
$-1<\frac12<1$, donc $\left(\frac12\right)^n\to0$.
=> $\lim\limits_{n\to+\infty}u_n=1$
# Exercice 2 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.5
$\overrightarrow{AB}(1\,;0\,;-2)$ et $\overrightarrow{AC}(0\,;1\,;-2)$.
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}0&1\\-2&-2\end{vmatrix}\vec i-\begin{vmatrix}1&0\\-2&-2\end{vmatrix}\vec j+\begin{vmatrix}1&0\\0&1\end{vmatrix}\vec k=2\vec i+2\vec j+\vec k$
## 1.b Plan $(ABC)$ | 0.5
$(ABC)$ : $2x+2y+z+d=0$. Avec $A(2\,;1\,;3)$ : $4+2+3+d=0$, donc $d=-9$.
=> $(ABC)$ : $2x+2y+z-9=0$
## 2.a Centre et rayon de $(S)$ | 0.5
$x^2+y^2+z^2-2x+2y-34=0\iff(x-1)^2+(y+1)^2+z^2=34+1+1=36$
=> $(S)$ a pour centre $\Omega(1\,;-1\,;0)$ et pour rayon 6.
## 2.b Distance et intersection | 0.5
=> $d(\Omega,(ABC))=\frac{|2-2+0-9|}{\sqrt{4+4+1}}=\frac93=3<6$ : le plan $(ABC)$ coupe $(S)$ suivant un cercle $(\Gamma)$.
## 3.a Droite $(\Delta)$ | 0.5
$\vec n(2\,;2\,;1)$, normal à $(ABC)$, dirige $(\Delta)$.
=> $(\Delta)$ : $x=1+2t$, $y=-1+2t$, $z=t$, avec $t\in\mathbb R$
## 3.b Centre du cercle | 0.5
Le centre de $(\Gamma)$ est le point commun à $(\Delta)$ et à $(ABC)$ : $2(1+2t)+2(-1+2t)+t-9=0\iff9t=9\iff t=1$.
=> Pour $t=1$, on obtient $(3\,;1\,;1)$ : c’est bien le point $B$.
# Exercice 3 · Nombres complexes | 3
## 1 Équation $z^2-4z+29=0$ | 0.75
$\Delta=16-116=-100=(10i)^2$
=> $z_1=2-5i$ et $z_2=2+5i$
## 2.a Argument de $u$ | 0.75
$u=b-\omega=5+8i-2-5i=3+3i$ et $|u|=3\sqrt2$, donc $u=3\sqrt2\left(\frac{\sqrt2}2+\frac{\sqrt2}2i\right)$.
=> $\arg u\equiv\frac\pi4\ [2\pi]$
## 2.b Argument de $\overline u$ | 0.25
=> $\arg\overline u\equiv-\arg u\equiv-\frac\pi4\ [2\pi]$
## 2.c Distances et angle | 0.75
$a-\omega=5+2i-2-5i=3-3i=\overline u$.
- $\Omega A=|a-\omega|=|\overline u|=|u|=|b-\omega|=\Omega B$.
- $\arg\left(\frac{b-\omega}{a-\omega}\right)\equiv\arg u-\arg\overline u\equiv\frac\pi4+\frac\pi4\ [2\pi]$.
=> $\Omega A=\Omega B$ et $\arg\left(\frac{b-\omega}{a-\omega}\right)\equiv\frac\pi2\ [2\pi]$
## 2.d Image de $A$ par $R$ | 0.5
$\Omega A=\Omega B$ et $\left(\overrightarrow{\Omega A},\overrightarrow{\Omega B}\right)\equiv\frac\pi2\ [2\pi]$.
=> $R(A)=B$
# Exercice 4 · Calcul des probabilités | 3
## 1 $p(A)$ | 1
Tirage simultané de 2 boules parmi 10 : $\operatorname{card}\Omega=C_{10}^2=45$. Deux rouges parmi 4 : $C_4^2=6$.
=> $p(A)=\frac6{45}=\frac2{15}$
## 2.a Valeurs de $X$ | 0.5
On tire 0, 1 ou 2 boules rouges sur les 4 : il en reste 4, 3 ou 2.
=> $X(\Omega)=\{2\,;3\,;4\}$
## 2.b Loi de $X$ | 1.5
- $X=3$ : on tire une rouge et une verte, $p(X=3)=\frac{C_4^1\times C_6^1}{45}=\frac{24}{45}=\frac8{15}$.
- $X=2$ : on tire deux rouges, $p(X=2)=p(A)=\frac2{15}$.
- $X=4$ : on tire deux vertes, $p(X=4)=\frac{C_6^2}{45}=\frac{15}{45}=\frac13$.
| $x_i$ | $2$ | $3$ | $4$ |
| $p(X=x_i)$ | $\frac2{15}$ | $\frac8{15}$ | $\frac13$ |
? Vérifie : $\frac2{15}+\frac8{15}+\frac5{15}=1$.
# Problème · Étude d’une fonction et calcul intégral | 8.5
## I.1.a Limite en $-\infty$ | 0.25
En $-\infty$ : $e^x\to0$, $e^{2x}\to0$ et $2x-2\to-\infty$.
=> $\lim\limits_{x\to-\infty}f(x)=-\infty$
## I.1.b Asymptote oblique | 0.5
$f(x)-(2x-2)=e^{2x}-4e^x\to0$ en $-\infty$.
=> La droite $(D)$ d’équation $y=2x-2$ est asymptote à $(C_f)$ au voisinage de $-\infty$.
## I.2.a Limite en $+\infty$ | 0.5
$f(x)=2x-2+e^x(e^x-4)$. En $+\infty$ : $e^x\to+\infty$ et $e^x-4\to+\infty$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$
## I.2.b Branche infinie en $+\infty$ | 0.5
$\frac{f(x)}x=2-\frac2x+\frac{e^x}x(e^x-4)$, avec $\frac{e^x}x\to+\infty$.
=> $\lim\limits_{x\to+\infty}\frac{f(x)}x=+\infty$ : $(C_f)$ admet en $+\infty$ une branche parabolique de direction l’axe des ordonnées.
## I.3.a Dérivée | 0.5
=> $f'(x)=2+2e^{2x}-4e^x=2(e^{2x}-2e^x+1)=2(e^x-1)^2$
## I.3.b Tableau de variations | 0.25
$f'(x)\ge0$ et $f'(x)=0$ seulement pour $x=0$ : $f$ est strictement croissante sur $\mathbb R$.
|~ $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| $f'(x)$ | | $+$ | $0$ | $+$ | |
| $f(x)$ | _$-\infty$ | $\nearrow$ | $-5$ | $\nearrow$ | ^$+\infty$ |
## I.3.c Existence de $\alpha$ | 0.75
$f$ est continue et strictement croissante sur $]1,\ln4[$. $f(1)=e^2-4e\approx-3{,}5<0$ et $f(\ln4)=2\ln4-2+16-16=2\ln4-2\approx0{,}8>0$.
=> D’après le théorème des valeurs intermédiaires, il existe un unique $\alpha\in]1,\ln4[$ tel que $f(\alpha)=0$.
## I.4.a Position de $(C_f)$ et $(D)$ | 0.5
$f(x)-(2x-2)=e^x(e^x-4)$ a le signe de $e^x-4$, et $e^x>4\iff x>\ln4$.
=> $(C_f)$ est au-dessus de $(D)$ sur $]\ln4,+\infty[$ et en dessous de $(D)$ sur $]-\infty\,,\ln4[$.
## I.4.b Point d’inflexion | 0.5
$f''(x)=4e^x(e^x-1)$ s’annule seulement en 0, en changeant de signe, et $f(0)=-2+1-4=-5$.
=> $(C_f)$ admet un unique point d’inflexion, de coordonnées $(0\,;-5)$.
## I.4.c Courbe | 0.75
@plot {"x":[-3,3],"y":[-9,4],"size":46,"f":[["2*x-2+exp(2*x)-4*exp(x)",[-3,1.9],"Cf",[1.95,2.9]],["2*x-2",[-3,3],"D",[2.6,2.2]]],"p":[[0,-5,""],[1.386,0.7726,""],[1.3,0,"α"]]}
La tangente est horizontale au point $(0\,;-5)$. $(C_f)$ coupe $(D)$ au point d’abscisse $\ln4$.
## I.5.a Intégrale | 0.5
$$\int_0^{\ln4}(e^{2x}-4e^x)\,dx=\left[\frac12e^{2x}-4e^x\right]_0^{\ln4}=(8-16)-\left(\frac12-4\right)$$
=> $\int_0^{\ln4}(e^{2x}-4e^x)\,dx=-\frac92$
## I.5.b Aire | 0.5
Sur $[0,\ln4]$, $(C_f)$ est en dessous de $(D)$ : $\mathcal A=\int_0^{\ln4}\left[(2x-2)-f(x)\right]dx=-\int_0^{\ln4}(e^{2x}-4e^x)\,dx$.
=> $\mathcal A=\frac92\,\text{cm}^2=4{,}5\,\text{cm}^2$
## II.1.a Équation différentielle | 0.5
Équation caractéristique : $r^2-3r+2=0$, de solutions $r_1=1$ et $r_2=2$.
=> Les solutions de $(E)$ sont $y(x)=ae^x+be^{2x}$, avec $a,b\in\mathbb R$.
## II.1.b Solution $g$ | 0.5
$g(0)=a+b=-3$ et $g'(0)=a+2b=-2$. Par différence, $b=1$, puis $a=-4$.
=> $g(x)=e^{2x}-4e^x$
## II.2.a Fonction réciproque | 0.75
$h=\ln\circ g$ et, sur $]\ln4,+\infty[$ : $g(x)=e^x(e^x-4)>0$ et $g'(x)=2e^x(e^x-2)>0$.
Donc $h'(x)=\frac{g'(x)}{g(x)}>0$ : $h$ est continue et strictement croissante. De plus $\lim\limits_{x\to(\ln4)^+}h(x)=-\infty$ et $\lim\limits_{x\to+\infty}h(x)=+\infty$.
=> $h$ admet une fonction réciproque $h^{-1}$ définie sur $h(]\ln4,+\infty[)=\mathbb R$.
## II.2.b Dérivée de $h^{-1}$ en $\ln5$ | 0.75
$h(\ln5)=\ln(e^{2\ln5}-4e^{\ln5})=\ln(25-20)=\ln5$, donc $h^{-1}(\ln5)=\ln5$.
$h'(\ln5)=\frac{2\times25-4\times5}{25-20}=\frac{30}5=6$
=> $(h^{-1})'(\ln5)=\frac1{h'(\ln5)}=\frac16$
