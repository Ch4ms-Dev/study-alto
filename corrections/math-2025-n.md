# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Équation de la sphère | 0.25
$O(0,0,0)$ et $R=2$, donc $x^2+y^2+z^2=R^2$.
=> $(S):\ x^2+y^2+z^2=4$
## 1.b Points de la sphère | 0.5
$0^2+0^2+2^2=4$ et $2^2+0^2+0^2=4$.
=> $A\in(S)$ et $B\in(S)$
## 2.a Intersection avec $(OAB)$ | 0.25
Le plan $(OAB)$ passe par le centre $O$ de la sphère, donc $d(O,(OAB))=0$.
=> L’intersection est le grand cercle de centre $O$ et de rayon $2$.
## 2.b Distance de $O$ à $(AB)$ | 0.5
$I(1,0,1)$, donc $\overrightarrow{OI}(1,0,1)$ et $\overrightarrow{AB}(2,0,-2)$ : $\overrightarrow{OI}\cdot\overrightarrow{AB}=2+0-2=0$.
$(OI)\perp(AB)$ et $I\in(AB)$ : $I$ est le projeté orthogonal de $O$ sur $(AB)$.
=> $d(O,(AB))=OI=\sqrt{1^2+0^2+1^2}=\sqrt2$
## 3.a Produit vectoriel | 0.5
$\overrightarrow{AB}(2,0,-2)$ et $\overrightarrow{AM}(0,m,-2)$ :
$$\overrightarrow{AB}\wedge\overrightarrow{AM}=\begin{vmatrix}0&m\\-2&-2\end{vmatrix}\vec i-\begin{vmatrix}2&0\\-2&-2\end{vmatrix}\vec j+\begin{vmatrix}2&0\\0&m\end{vmatrix}\vec k$$
=> $\overrightarrow{AB}\wedge\overrightarrow{AM}=2m\,\vec i+4\,\vec j+2m\,\vec k$
## 3.b Équation du plan $(ABM)$ | 0.25
Le vecteur $\frac12(\overrightarrow{AB}\wedge\overrightarrow{AM})=(m,2,m)$ est normal au plan. L’équation est donc $mx+2y+mz+d=0$. Avec $A(0,0,2)$ : $2m+d=0$, soit $d=-2m$.
=> $(ABM):\ mx+2y+mz-2m=0$
## 3.c Distance de $O$ à $(ABM)$ | 0.25
=> $d(O,(ABM))=\frac{|0+0+0-2m|}{\sqrt{m^2+2^2+m^2}}=\frac{2|m|}{\sqrt{4+2m^2}}$
## 4 Rayon du cercle $(\Gamma_m)$ | 0.5
? Pour une section de sphère : $r=\sqrt{R^2-d^2}$.
$$r^2=4-\frac{4m^2}{4+2m^2}=4-\frac{2m^2}{2+m^2}=\frac{8+2m^2}{2+m^2}=\frac{2(2+m^2)+4}{2+m^2}=2+\frac{4}{2+m^2}$$
Pour tout réel $m$ : $2+m^2\ge2$, donc $0<\frac{4}{2+m^2}\le2$ et $2<r^2\le4$.
=> $r=\sqrt{2+\frac{4}{2+m^2}}$ et $\sqrt2<r\le2$
# Exercice 2 · Nombres complexes | 3,5
## 1.a Milieu de $[AB]$ | 0.5
$a+b=(1+2i)+(1-2i)=2$.
=> $p=\frac{a+b}{2}=1$
## 1.b Équation du second degré | 0.5
$a+b=2$ et $ab=a\bar a=|a|^2=1^2+2^2=5$. Les nombres $a$ et $b$ sont donc les solutions de $z^2-(a+b)z+ab=0$.
=> $a$ et $b$ sont les solutions de $z^2-2z+5=0$.
## 2.a Égalité de trois modules | 0.5
$\omega-a=\frac32-2i$, $\ \omega-b=\frac32+2i$, $\ \omega-c=\frac52-\frac{9+3i}{2}=-2-\frac32i$.
=> $|\omega-a|=|\omega-b|=|\omega-c|=\sqrt{\frac94+4}=\frac52$
## 2.b Cercle circonscrit | 0.25
$\Omega A=\Omega B=\Omega C=\frac52$.
=> $\Omega$ est équidistant de $A$, $B$ et $C$ : c’est le centre du cercle circonscrit au triangle $ABC$.
## 3.a Calcul d’un quotient | 0.25
$d-c=\frac{3+3i-9-3i}{2}=-3$ et $a-b=4i$.
=> $\frac{d-c}{a-b}=\frac{-3}{4i}=\frac{-3\times(-i)}{4}=\frac34i$
## 3.b Droites perpendiculaires | 0.5
$d-b=\frac{3+3i}{2}-1+2i=\frac12+\frac72i$ et $c-a=\frac{9+3i}{2}-1-2i=\frac72-\frac12i$.
$$(c-a)\,e^{i\frac\pi2}=i\left(\frac72-\frac12i\right)=\frac12+\frac72i=d-b$$
Donc $\left(\overrightarrow{AC},\overrightarrow{BD}\right)\equiv\arg\frac{d-b}{c-a}\equiv\frac\pi2\ [2\pi]$.
=> $d-b=(c-a)e^{i\frac\pi2}$ et $(DB)\perp(AC)$
## 4.a Écriture complexe de $h$ | 0.25
$z'-c=\frac23(z-c)$, donc $z'=\frac23z+\frac13c=\frac23z+\frac{3+i}{2}$.
=> $z'=\frac23z+\frac32+\frac12i$
## 4.b Affixe de $G$ | 0.25
=> $g=\frac23\times1+\frac32+\frac12i=\frac{13}{6}+\frac12i$
## 5 Points alignés | 0.5
$g-\omega=\frac{13}{6}-\frac{15}{6}+\frac12i=-\frac13+\frac12i$ et $d-\omega=\frac{3+3i}{2}-\frac52=-1+\frac32i$.
=> $d-\omega=3\,(g-\omega)$, donc $\overrightarrow{\Omega D}=3\,\overrightarrow{\Omega G}$ : $\Omega$, $G$ et $D$ sont alignés.
# Exercice 3 · Probabilités | 2,5
? Tirage simultané de 2 boules parmi 6 : $\mathrm{card}\,\Omega=C_6^2=15$.
## 1.a Deux boules numérotées 1 | 0.5
Quatre boules portent le numéro 1 : trois blanches et une noire.
=> $p(A)=\frac{C_4^2}{15}=\frac{6}{15}=\frac25$
## 1.b Deux boules de même couleur | 0.5
=> $p(B)=\frac{C_4^2+C_2^2}{15}=\frac{6+1}{15}=\frac{7}{15}$
## 1.c Indépendance | 0.5
$A\cap B$ : deux boules de même couleur portant 1. Ce sont deux blanches numérotées 1, parmi trois : $p(A\cap B)=\frac{C_3^2}{15}=\frac{3}{15}=\frac15$.
$p(A)\times p(B)=\frac25\times\frac{7}{15}=\frac{14}{75}$, alors que $\frac15=\frac{15}{75}$.
=> $p(A\cap B)\ne p(A)\times p(B)$ : $A$ et $B$ ne sont pas indépendants.
## 2.a Loi de $X$ | 0.75
? On répète 3 fois la même épreuve, dans les mêmes conditions, et on compte les succès : $X$ suit la loi binomiale de paramètres $n=3$ et $p=\frac25$.
$p(X=k)=C_3^k\left(\frac25\right)^k\left(\frac35\right)^{3-k}$ :
| $x_i$ | $0$ | $1$ | $2$ | $3$ |
| $p(X=x_i)$ | $\frac{27}{125}$ | $\frac{54}{125}$ | $\frac{36}{125}$ | $\frac{8}{125}$ |
Vérification : $27+54+36+8=125$.
## 2.b Espérance | 0.25
=> $E(X)=np=3\times\frac25=\frac65$
# Problème · Partie I | 2,75
## 1.a Lecture graphique | 0.25
Sur $]0,+\infty[$, la courbe $(C_g)$ est strictement au-dessus de $(C_h)$.
=> $g(x)-h(x)>0$
## 1.b Une inégalité | 0.5
D’après 1.a, $h(x)<g(x)$, soit $2\ln x-(\ln x)^2<x^2$. On divise par $x^2>0$ :
=> $\frac{2\ln x-(\ln x)^2}{x^2}<1$
## 2.a Primitive de $\ln$ | 0.5
$H$ est dérivable sur $]0,+\infty[$ et $H'(x)=\ln x+x\times\frac1x-1=\ln x$ : $H$ est une primitive de $\ln$.
$$\int_1^{e^2}\ln x\,dx=\left[x\ln x-x\right]_1^{e^2}=(2e^2-e^2)-(0-1)$$
=> $\int_1^{e^2}\ln x\,dx=1+e^2$
## 2.b Intégration par parties | 0.5
On pose $u(x)=(\ln x)^2$ et $v'(x)=1$, donc $u'(x)=\frac{2\ln x}{x}$ et $v(x)=x$ :
$$\int_1^{e^2}(\ln x)^2dx=\left[x(\ln x)^2\right]_1^{e^2}-2\int_1^{e^2}\ln x\,dx=4e^2-2(1+e^2)$$
=> $\int_1^{e^2}(\ln x)^2\,dx=2e^2-2$
## 2.c Équation $h(x)=0$ | 0.5
$h(x)=\ln x\,(2-\ln x)=0\iff\ln x=0$ ou $\ln x=2\iff x=1$ ou $x=e^2$.
=> $(C_h)$ coupe l’axe des abscisses aux points $(1,0)$ et $(e^2,0)$.
## 2.d Aire | 0.5
Si $x\in[1,e^2]$, alors $0\le\ln x\le2$, donc $h(x)=\ln x(2-\ln x)\ge0$.
$$\mathcal A=\int_1^{e^2}h(x)\,dx=2\int_1^{e^2}\ln x\,dx-\int_1^{e^2}(\ln x)^2dx=2(1+e^2)-(2e^2-2)$$
=> $\mathcal A=4$ unités d’aire
# Problème · Partie II | 6,5
## 1.a Limite en $0^+$ | 0.5
$\lim\limits_{x\to0^+}(\ln x)^2=+\infty$ et $\lim\limits_{x\to0^+}\frac1x=+\infty$, donc $\lim\limits_{x\to0^+}\frac{(\ln x)^2}{x}=+\infty$.
=> $\lim\limits_{x\to0^+}f(x)=-\infty$ : la droite $x=0$ est une asymptote verticale à $(C_f)$.
## 1.b Limite en $+\infty$ | 0.5
On pose $t=\sqrt x$, donc $x=t^2$ et $\ln x=2\ln t$ :
$$\lim_{x\to+\infty}\frac{(\ln x)^2}{x}=\lim_{t\to+\infty}\frac{(2\ln t)^2}{t^2}=\lim_{t\to+\infty}4\left(\frac{\ln t}{t}\right)^2=0$$
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$
## 1.c Asymptote oblique | 0.5
=> $\lim\limits_{x\to+\infty}\left[f(x)-x\right]=\lim\limits_{x\to+\infty}-\frac{(\ln x)^2}{x}=0$ : la droite $y=x$ est asymptote oblique au voisinage de $+\infty$.
## 2.a Dérivée | 0.75
$f$ est dérivable sur $]0,+\infty[$. Avec $\left((\ln x)^2\right)'=2\times\frac1x\times\ln x$ :
$$f'(x)=1-\frac{\frac{2\ln x}{x}\times x-(\ln x)^2\times1}{x^2}$$
=> $f'(x)=1-\frac{2\ln x-(\ln x)^2}{x^2}$
## 2.b Monotonie | 0.5
D’après I.1.b, $\frac{2\ln x-(\ln x)^2}{x^2}<1$, donc $f'(x)>0$ pour tout $x>0$.
=> $f$ est strictement croissante sur $]0,+\infty[$.
## 3.a Équation $f(x)=0$ | 0.5
$f$ est continue et strictement croissante sur $]0,+\infty[$, et $f(]0,+\infty[)=]-\infty,+\infty[$. Cet intervalle contient $0$.
=> L’équation $f(x)=0$ admet une solution unique $\alpha$ dans $]0,+\infty[$.
## 3.b Encadrement de $\alpha$ et égalité | 0.75
$f(e^{-1})=\frac1e-\frac{(-1)^2}{e^{-1}}=\frac1e-e<0$ et $f(1)=1>0$. $f$ est strictement croissante et $f(\alpha)=0$, donc $e^{-1}<\alpha<1$.
$f(\alpha)=0$ donne $\alpha=\frac{(\ln\alpha)^2}{\alpha}$, soit $(\ln\alpha)^2=\alpha^2$, donc $\ln\alpha=\alpha$ ou $\ln\alpha=-\alpha$. Or $\alpha<1$, donc $\ln\alpha<0$.
=> $e^{-1}<\alpha<1$ et $\ln\alpha=-\alpha$
! Justifie le choix du signe : sans « $\ln\alpha<0$ », il reste deux possibilités.
## 3.c Inégalité $f(x)\le x$ | 0.25
=> $f(x)-x=-\frac{(\ln x)^2}{x}\le0$, donc $f(x)\le x$ pour tout $x>0$.
## 3.d Tangente au point d’abscisse 1 | 0.5
$f(1)=1$ et $f'(1)=1-0=1$, donc $(T):y=f'(1)(x-1)+f(1)=(x-1)+1$.
=> $(T):\ y=x$
## 4.a Fonction réciproque | 0.5
$\varphi$ est continue et strictement croissante sur $]0,1]$. Elle admet une fonction réciproque définie sur $J=\varphi(]0,1])=\left]\lim\limits_{x\to0^+}f(x),f(1)\right]$.
=> $J=]-\infty,1]$
## 4.b Dérivée de $\varphi^{-1}$ en 0 | 0.5
$\varphi(\alpha)=0$. Avec $\ln\alpha=-\alpha$ :
$$\varphi'(\alpha)=1-\frac{2\ln\alpha-(\ln\alpha)^2}{\alpha^2}=1-\frac{-2\alpha-\alpha^2}{\alpha^2}=1+\frac2\alpha+1=\frac{2+2\alpha}{\alpha}\ne0$$
=> $\varphi^{-1}$ est dérivable en $0$ et $\left(\varphi^{-1}\right)'(0)=\frac{1}{\varphi'(\alpha)}=\frac{\alpha}{2+2\alpha}$
## 4.c Courbe de $\varphi^{-1}$ | 0.75
La courbe de $\varphi^{-1}$ est la symétrique de celle de $\varphi$ par rapport à la droite $y=x$. Elle passe par $(0,\alpha)$ et par $(1,1)$, où la tangente est encore $y=x$. L’axe des abscisses est une asymptote en $-\infty$.
@plot {"x":[-3,2],"y":[-3,2],"size":52,"f":[["x-log(x)*log(x)/x",[0.2,1],"φ",[0.6,-1.4]],["INV",null,"φ⁻¹",[-2,0.55]],["x",[-3,2],"y = x",[1.3,1.15]]],"p":[[1,1],[0.567,0,"α"],[0,0.567]]}
# Problème · Partie III | 1,75
## 1 Minoration par récurrence | 0.5
**Initialisation.** $u_0=e>1$.
**Hérédité.** Supposons $u_n>1$. $f$ est strictement croissante sur $]0,+\infty[$, donc $f(u_n)>f(1)$, soit $u_{n+1}>1$.
=> Pour tout $n\in\mathbb N$ : $1<u_n$
## 2.a Monotonie | 0.5
D’après II.3.c, $f(u_n)\le u_n$, soit $u_{n+1}\le u_n$.
=> $(u_n)$ est décroissante.
## 2.b Convergence | 0.25
=> $(u_n)$ est décroissante et minorée par $1$, donc elle est convergente.
## 2.c Limite | 0.5
Soit $\ell$ la limite : $\ell\ge1$. $f$ est continue sur $[1,+\infty[$ et $f([1,+\infty[)\subset[1,+\infty[$, donc $f(\ell)=\ell$.
$f(\ell)=\ell\iff\frac{(\ln\ell)^2}{\ell}=0\iff\ln\ell=0\iff\ell=1$.
=> $\lim\limits_{n\to+\infty}u_n=1$
