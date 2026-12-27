# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.5
$\overrightarrow{AB}(-3+1,\,2-0,\,2-1)=(-2,2,1)$ et $\overrightarrow{AC}(-1+1,\,1-0,\,2-1)=(0,1,1)$.
$$\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}2&1\\1&1\end{vmatrix}\vec i-\begin{vmatrix}-2&0\\1&1\end{vmatrix}\vec j+\begin{vmatrix}-2&0\\2&1\end{vmatrix}\vec k$$
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=\vec i+2\vec j-2\vec k$
! Le deuxième déterminant porte un signe moins : $-(-2\times1-0\times1)=+2$. C’est l’erreur la plus fréquente.
## 1.b Équation du plan $(ABC)$ | 0.25
Le vecteur $\overrightarrow{AB}\wedge\overrightarrow{AC}\,(1,2,-2)$ n’est pas nul : $A$, $B$, $C$ ne sont pas alignés et ce vecteur est normal au plan $(ABC)$.
Une équation est donc $x+2y-2z+d=0$. Comme $A(-1,0,1)\in(ABC)$ : $-1+0-2+d=0$, donc $d=3$.
=> $(ABC):\ x+2y-2z+3=0$
## 1.c Position de $(\Delta)$ | 0.5
$\vec u\cdot(\overrightarrow{AB}\wedge\overrightarrow{AC})=2\times1+1\times2+2\times(-2)=0$.
Le vecteur directeur $\vec u$ de $(\Delta)$ est orthogonal au vecteur normal du plan $(ABC)$.
=> $(\Delta)$ est parallèle au plan $(ABC)$.
## 2.a Rayon de la sphère | 0.5
$\overrightarrow{\Omega D}(2-0,\,7-3,\,-4-0)=(2,4,-4)$, donc $\overrightarrow{\Omega D}\cdot\vec u=2\times2+4\times1+(-4)\times2=0$.
Ainsi $(\Omega D)\perp(\Delta)$ avec $D\in(\Delta)$ : $D$ est le projeté orthogonal de $\Omega$ sur $(\Delta)$. La sphère est tangente à $(\Delta)$, donc son rayon est la distance de $\Omega$ à $(\Delta)$ :
=> $R=\Omega D=\sqrt{2^2+4^2+(-4)^2}=\sqrt{36}=6$
## 2.b Section de la sphère par le plan | 0.75
$$d(\Omega,(ABC))=\frac{|0+2\times3-2\times0+3|}{\sqrt{1^2+2^2+(-2)^2}}=\frac{9}{3}=3$$
Comme $3<6$, soit $d<R$, le plan $(ABC)$ coupe la sphère $(S)$ suivant un cercle $(\Gamma)$ de rayon
=> $r=\sqrt{R^2-d^2}=\sqrt{36-9}=\sqrt{27}=3\sqrt3$
## 2.c Centre du cercle | 0.5
$\overrightarrow{C\Omega}(0+1,\,3-1,\,0-2)=(1,2,-2)$, donc $\overrightarrow{C\Omega}=\overrightarrow{AB}\wedge\overrightarrow{AC}$.
Le vecteur $\overrightarrow{C\Omega}$ est normal au plan $(ABC)$ et $C\in(ABC)$ : $C$ est le projeté orthogonal de $\Omega$ sur ce plan.
=> $C$ est le centre du cercle $(\Gamma)$.
# Exercice 2 · Nombres complexes | 3,5
## 1.a Forme trigonométrique de $a$ | 0.5
$|a|=\sqrt{\left(\frac{\sqrt3}{2}\right)^2+\left(\frac12\right)^2}=1$, avec $\cos\frac\pi6=\frac{\sqrt3}{2}$ et $\sin\frac\pi6=\frac12$.
=> $a=\cos\frac\pi6+i\sin\frac\pi6=e^{i\frac\pi6}$
## 1.b Carré et module de $b$ | 0.5
$b^2=\left(e^{i\frac{\pi}{12}}\right)^2=e^{i\frac{2\pi}{12}}=e^{i\frac\pi6}=a$.
$b\,\overline b=e^{i\frac{\pi}{12}}\times e^{-i\frac{\pi}{12}}=e^0=1$. On peut aussi écrire $b\,\overline b=|b|^2=1$.
## 1.c Une égalité à montrer | 0.5
? Pars du membre de droite, le plus compliqué, et développe.
$a+1=\frac{2+\sqrt3}{2}+\frac12i$, donc
$$(2-\sqrt3)\,i\,(a+1)=\frac{(2-\sqrt3)(2+\sqrt3)}{2}\,i-\frac{2-\sqrt3}{2}=\frac{4-3}{2}\,i-1+\frac{\sqrt3}{2}=a-1$$
=> $a-1=(2-\sqrt3)\,i\,(a+1)$
## 2.a Points $O$, $B$, $D$ alignés | 0.5
$T(A)=D$ signifie $d=a+c=a+1$. D’après 1.b, $a=b^2$ et $1=b\,\overline b$, donc
$$d=b^2+b\,\overline b=b\,(b+\overline b)$$
De plus $b+\overline b=2\,\mathrm{Re}(b)=2\cos\frac{\pi}{12}$ est un réel, donc $\overrightarrow{OD}=(b+\overline b)\,\overrightarrow{OB}$.
=> $O$, $B$ et $D$ sont alignés.
## 2.b Argument de $d$ | 0.5
$d=2\cos\frac{\pi}{12}\;e^{i\frac{\pi}{12}}$ et $2\cos\frac{\pi}{12}>0$ car $0<\frac{\pi}{12}<\frac\pi2$. C’est donc la forme exponentielle de $d$.
=> $\arg(d)\equiv\frac{\pi}{12}\ [2\pi]$
! Sans la phrase « $2\cos\frac{\pi}{12}$ est strictement positif », la déduction n’est pas complète.
## 3.a Droites perpendiculaires | 0.5
$c=1$ et $d=a+1$, avec $d\neq0$. D’après 1.c :
$$\frac{a-c}{d}=\frac{a-1}{a+1}=(2-\sqrt3)\,i$$
Or $\left(\overrightarrow{OD},\overrightarrow{CA}\right)\equiv\arg\frac{a-c}{d}\equiv\frac\pi2\ [2\pi]$ car $2-\sqrt3>0$.
=> $(AC)\perp(OD)$
## 3.b Nature de $OCDA$ | 0.5
$D$ est l’image de $A$ par la translation de vecteur $\overrightarrow{OC}$, donc $\overrightarrow{AD}=\overrightarrow{OC}$ : $OCDA$ est un parallélogramme. Ses diagonales $[OD]$ et $[AC]$ sont perpendiculaires d’après 3.a.
=> $OCDA$ est un losange.
# Exercice 3 · Probabilités | 2,5
? Le tirage est simultané : l’ordre ne compte pas, on utilise des combinaisons. L’urne contient $5+4+2=11$ boules, donc $\mathrm{card}\,\Omega=C_{11}^3=\frac{11\times10\times9}{3\times2\times1}=165$ tirages équiprobables.
## 1.a Trois boules de même couleur | 0.5
Il y a seulement 2 boules vertes, donc les trois boules sont blanches ou noires.
=> $p(A)=\frac{C_5^3+C_4^3}{165}=\frac{10+4}{165}=\frac{14}{165}$
## 1.b Au moins une boule verte | 0.5
$\overline B$ : « ne tirer aucune boule verte ». On choisit 3 boules parmi les 9 autres :
$$p(\overline B)=\frac{C_9^3}{165}=\frac{84}{165}=\frac{28}{55}$$
=> $p(B)=1-p(\overline B)=1-\frac{28}{55}=\frac{27}{55}$
## 2 Probabilité de $A\cup B$ | 0.5
Si les trois boules ont la même couleur, aucune n’est verte : $A$ et $B$ sont incompatibles, $A\cap B=\varnothing$.
=> $p(A\cup B)=p(A)+p(B)=\frac{14}{165}+\frac{81}{165}=\frac{95}{165}=\frac{19}{33}$
## 3.a Loi de $X$ | 0.75
$p(X=0)=p(\overline B)=\frac{28}{55}$ ; $p(X=1)=\frac{C_2^1\times C_9^2}{165}=\frac{2\times36}{165}=\frac{24}{55}$ ; $p(X=2)=\frac{C_2^2\times C_9^1}{165}=\frac{9}{165}=\frac{3}{55}$.
| $x_i$ | $0$ | $1$ | $2$ |
| $p(X=x_i)$ | $\frac{28}{55}$ | $\frac{24}{55}$ | $\frac{3}{55}$ |
Vérification : $28+24+3=55$, la somme vaut bien 1.
## 3.b Espérance | 0.25
=> $E(X)=0\times\frac{28}{55}+1\times\frac{24}{55}+2\times\frac{3}{55}=\frac{30}{55}=\frac{6}{11}$
# Problème · Partie I | 3,25
## 1.a Valeurs en 1 | 0.5
$g(1)=1-\ln1=1$ et $h(1)=1^2\times e^0=1$. Les deux courbes se coupent au point $(1,1)$.
## 1.b Équation $g(x)=0$ | 0.5
Pour $x>0$ : $g(x)=0\iff\ln x=1\iff x=e$.
=> $S=\{e\}$
## 2.a Lecture graphique | 0.5
Sur $]0,1[$, la courbe $(\mathscr C_h)$ est strictement au-dessous de $(\mathscr C_g)$, donc $h(x)-g(x)<0$.
Sur $]1,+\infty[$, la courbe $(\mathscr C_h)$ est strictement au-dessus de $(\mathscr C_g)$, donc $h(x)-g(x)>0$.
## 2.b Intégration par parties | 0.5
On pose $u(x)=1-\ln x$ et $v'(x)=1$, donc $u'(x)=-\frac1x$ et $v(x)=x$. Les fonctions sont dérivables et leurs dérivées sont continues sur $[1,e]$.
$$\int_1^e g(x)\,dx=\Big[x(1-\ln x)\Big]_1^e+\int_1^e x\times\frac1x\,dx=(0-1)+(e-1)$$
=> $\int_1^e g(x)\,dx=e-2$
## 2.c Primitive de $h$ | 0.75
$H$ est dérivable sur $]0,+\infty[$ et
$$H'(x)=e^{x-1}(x^2-2x+2)+e^{x-1}(2x-2)=x^2e^{x-1}=h(x)$$
Donc $H$ est une primitive de $h$, et $\int_0^1h(x)\,dx=H(1)-H(0)=e^0\times1-e^{-1}\times2$.
=> $\int_0^1h(x)\,dx=1-\frac2e$
## 2.d Aire du domaine hachuré | 0.5
Le domaine est limité par l’axe des abscisses, par $(\mathscr C_h)$ sur $[0,1]$ puis par $(\mathscr C_g)$ sur $[1,e]$. Les deux fonctions y sont positives :
=> $\mathcal A=\int_0^1h(x)\,dx+\int_1^eg(x)\,dx=1-\frac2e+e-2=e-1-\frac2e\approx0{,}98$ unité d’aire
# Problème · Partie II | 6
## 1.a Limite en $0^+$ | 0.5
$\lim\limits_{x\to0^+}\ln x=-\infty$ et $\lim\limits_{x\to0^+}\frac1x=+\infty$, donc $\lim\limits_{x\to0^+}\frac{\ln x}{x}=-\infty$. De plus $\lim\limits_{x\to0^+}e^{x-1}=\frac1e$.
=> $\lim\limits_{x\to0^+}f(x)=+\infty$ : la droite $x=0$ est une asymptote verticale à $(\mathscr C_f)$.
## 1.b Limite en $+\infty$ | 0.25
$\lim\limits_{x\to+\infty}e^{x-1}=+\infty$ et $\lim\limits_{x\to+\infty}\frac{\ln x}{x}=0$, donc $\lim\limits_{x\to+\infty}f(x)=+\infty$.
## 1.c Branche infinie | 0.5
$$\frac{f(x)}{x}=\frac{e^{x-1}}{x}-\frac{\ln x}{x^2}=\frac1e\times\frac{e^x}{x}-\frac{\ln x}{x}\times\frac1x$$
Or $\lim\limits_{x\to+\infty}\frac{e^x}{x}=+\infty$ et $\lim\limits_{x\to+\infty}\frac{\ln x}{x}\times\frac1x=0$.
=> $\lim\limits_{x\to+\infty}\frac{f(x)}{x}=+\infty$ : $(\mathscr C_f)$ admet une branche parabolique de direction l’axe des ordonnées.
## 2.a Dérivée | 0.75
$f$ est dérivable sur $]0,+\infty[$ comme somme et quotient de fonctions dérivables :
$$f'(x)=e^{x-1}-\frac{\frac1x\times x-\ln x}{x^2}=\frac{x^2e^{x-1}-(1-\ln x)}{x^2}$$
=> $f'(x)=\frac{h(x)-g(x)}{x^2}$
## 2.b Tableau de variations | 0.5
$x^2>0$, donc $f'(x)$ a le signe de $h(x)-g(x)$, connu par la question I.2.a. De plus $f(1)=e^0-0=1$.
|~ $x$ | $0$ | | $1$ | | $+\infty$ |
| $f'(x)$ | // | $-$ | $0$ | $+$ | |
| $f(x)$ | ^$+\infty$ | $\searrow$ | _$1$ | $\nearrow$ | ^$+\infty$ |
## 2.c Une inégalité | 0.5
D’après le tableau, $1$ est le minimum de $f$ sur $]0,+\infty[$, donc $f(x)\ge1$, c’est-à-dire $e^{x-1}-\frac{\ln x}{x}\ge1$.
=> Pour tout $x>0$ : $e^{x-1}\ge1+\frac{\ln x}{x}$
## 3 Équation $f(x)=x$ | 0.75
? Pour résoudre $f(x)=x$, on étudie la fonction différence et on applique le théorème des valeurs intermédiaires.
Soit $k(x)=f(x)-x$. Elle est continue sur $\left[\frac32,2\right]$ et
- $k\left(\frac32\right)\approx1{,}38-1{,}5=-0{,}12<0$ ;
- $k(2)\approx2{,}37-2=0{,}37>0$.
=> $k\left(\frac32\right)\times k(2)<0$, donc il existe $\alpha\in\left]\frac32,2\right[$ tel que $f(\alpha)=\alpha$.
## 4.a Fonction réciproque | 0.5
$f'(x)>0$ sur $]1,+\infty[$ : $\varphi$ est continue et strictement croissante sur $[1,+\infty[$. Elle admet donc une fonction réciproque définie sur $J=\varphi([1,+\infty[)=\left[f(1),\lim\limits_{x\to+\infty}f(x)\right[$.
=> $J=[1,+\infty[$
## 4.b Sens de variation de $\varphi^{-1}$ | 0.25
Une fonction et sa réciproque ont le même sens de variation. $\varphi$ est strictement croissante, donc $\varphi^{-1}$ est strictement croissante sur $J$.
## 5.a Lecture graphique | 0.5
Sur $[1,\alpha]$, la courbe $(\mathscr C_\varphi)$ est au-dessous de la droite $(\Delta):y=x$, et la touche en $1$ et en $\alpha$. Donc $\varphi(x)\le x$.
## 5.b Inégalité pour $\varphi^{-1}$ | 0.5
Soit $x\in[1,\alpha]$. Comme $\varphi^{-1}$ est croissante, $\varphi^{-1}(1)=1$ et $\varphi^{-1}(\alpha)=\alpha$, on a $\varphi^{-1}(x)\in[1,\alpha]$.
On applique 5.a au réel $\varphi^{-1}(x)$ : $\varphi\left(\varphi^{-1}(x)\right)\le\varphi^{-1}(x)$.
=> Pour tout $x\in[1,\alpha]$ : $\varphi^{-1}(x)\ge x$
## 5.c Courbe de $\varphi^{-1}$ | 0.5
Dans un repère orthonormé, $(\mathscr C_{\varphi^{-1}})$ est le symétrique de $(\mathscr C_\varphi)$ par rapport à la droite $y=x$. On place les symétriques de quelques points. Au point $(1,1)$, $(\mathscr C_\varphi)$ a une tangente horizontale, donc $(\mathscr C_{\varphi^{-1}})$ a une tangente verticale.
@plot {"x":[0,5],"y":[0,5],"size":44,"f":[["exp(x-1)-log(x)/x",[1,2.75],"Cφ",[2.05,4.2]],["INV",[1,5],"Cφ⁻¹",[4.0,2.3]],["x",[0,5],"y = x",[4.05,4.75]]],"p":[[1,1,""],[1.698,1.698,""]],"seg":[[1.698,0,1.698,1.698],[0,1.698,1.698,1.698]]}
# Problème · Partie III | 1,75
## 1 Encadrement par récurrence | 0.5
**Initialisation.** $u_0\in\,]1,\alpha[$, donc $1<u_0<\alpha$.
**Hérédité.** Supposons $1<u_n<\alpha$. Comme $\varphi^{-1}$ est strictement croissante sur $[1,+\infty[$ : $\varphi^{-1}(1)<\varphi^{-1}(u_n)<\varphi^{-1}(\alpha)$. Or $\varphi(1)=1$ et $\varphi(\alpha)=\alpha$, donc $\varphi^{-1}(1)=1$ et $\varphi^{-1}(\alpha)=\alpha$. Ainsi $1<u_{n+1}<\alpha$.
=> Pour tout $n\in\mathbb N$ : $1<u_n<\alpha$
## 2 Monotonie | 0.5
Pour tout $n$, $u_n\in[1,\alpha]$. D’après II.5.b, $\varphi^{-1}(u_n)\ge u_n$, soit $u_{n+1}\ge u_n$.
=> $(u_n)$ est croissante.
## 3 Convergence et limite | 0.75
$(u_n)$ est croissante et majorée par $\alpha$, donc elle converge vers un réel $\ell$.
$\varphi^{-1}$ est continue sur $[1,\alpha]$, l’image de $[1,\alpha]$ par $\varphi^{-1}$ est $[1,\alpha]$ et $u_{n+1}=\varphi^{-1}(u_n)$. Donc $\varphi^{-1}(\ell)=\ell$, c’est-à-dire $\varphi(\ell)=\ell$.
Sur $[1,\alpha]$, la courbe $(\mathscr C_\varphi)$ coupe la droite $y=x$ seulement aux points d’abscisses $1$ et $\alpha$. Or $(u_n)$ est croissante, donc $\ell\ge u_0>1$.
=> $\lim\limits_{n\to+\infty}u_n=\alpha$
! Il faut éliminer la solution $\ell=1$ avec un argument, sinon la conclusion n’est pas justifiée.
