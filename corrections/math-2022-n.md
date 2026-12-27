# Exercice 1 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.5
$\overrightarrow{AB}(1,1,-1)$ et $\overrightarrow{AC}(-1,0,1)$.
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=(1\times1-(-1)\times0)\vec i+((-1)(-1)-1\times1)\vec j+(1\times0-1\times(-1))\vec k=\vec i+\vec k$
## 1.b Équation de $(ABC)$ | 0.25
$\vec i+\vec k$ est normal au plan : $x+z+d=0$. Avec $A(0,1,1)$, $d=-1$.
=> $(ABC):x+z-1=0$
## 2 Équation de $(S)$ | 0.5
=> $(x-1)^2+(y-1)^2+(z-2)^2=2$, soit $x^2+y^2+z^2-2x-2y-4z+4=0$
## 3 Plan tangent en $A$ | 0.5
$d(\Omega,(ABC))=\frac{|1+2-1|}{\sqrt2}=\sqrt2=R$, donc $(ABC)$ est tangent à $(S)$. De plus $\overrightarrow{\Omega A}(-1,0,-1)=-(\vec i+\vec k)$ est normal à $(ABC)$ et $A\in(ABC)$.
=> $A$ est le projeté orthogonal de $\Omega$ sur $(ABC)$ : c’est le point de contact.
## 4.a Représentation paramétrique de $(\Delta)$ | 0.25
=> $x=-1+t\,;\ y=1\,;\ z=2+t\quad(t\in\mathbb R)$
## 4.b Droite tangente à $(S)$ | 0.5
On remplace dans l’équation de $(S)$ : $(t-2)^2+0+t^2=2\iff2t^2-4t+2=0\iff(t-1)^2=0$.
=> Une seule solution, $t=1$ : $(\Delta)$ est tangente à $(S)$ au point $D(0,1,3)$.
## 4.c Distance de $A$ à $(\Delta)$ | 0.5
$\overrightarrow{AC}\cdot(\vec i+\vec k)=-1+1=0$, donc $(AC)\perp(\Delta)$. Comme $C\in(\Delta)$, $C$ est le projeté orthogonal de $A$ sur $(\Delta)$.
=> $d(A,(\Delta))=AC=\sqrt{1+0+1}=\sqrt2$
# Exercice 2 · Nombres complexes | 3
## 1 Affixe de $D$ | 0.5
=> $d=b+a=-1+i\sqrt3-1-i\sqrt3=-2$
## 2 Affixe de $C$ | 0.5
$c-d=e^{i\frac{2\pi}3}(b-d)$, avec $e^{i\frac{2\pi}3}=-\frac12+i\frac{\sqrt3}{2}$ et $b-d=1+i\sqrt3$.
=> $c=-2+\left(-\frac12+i\frac{\sqrt3}2\right)(1+i\sqrt3)=-2-\frac12-\frac32=-4$
## 3.a Forme trigonométrique | 0.5
=> $\frac{b-c}{a-c}=\frac{3+i\sqrt3}{3-i\sqrt3}=\frac{(3+i\sqrt3)^2}{12}=\frac{6+6i\sqrt3}{12}=\frac12+i\frac{\sqrt3}2=\cos\frac\pi3+i\sin\frac\pi3$
## 3.b Égalité | 0.5
$\left(\frac{b-c}{a-c}\right)^2=\left(e^{i\frac\pi3}\right)^2=e^{i\frac{2\pi}3}$. D’autre part, la question 2 donne $\frac{c-d}{b-d}=e^{i\frac{2\pi}3}$.
=> $\left(\frac{b-c}{a-c}\right)^2=\frac{c-d}{b-d}$
## 4.a Point de $(\Gamma)$ | 0.25
=> $M\in(\Gamma)$, donc $DM=2$, c’est-à-dire $|z-(-2)|=|z+2|=2$.
## 4.b Somme $z+\bar z$ | 0.5
$M\in(\Gamma')$, donc $|z|=4$. On élève $|z+2|=2$ au carré : $(z+2)(\bar z+2)=4$, donc $z\bar z+2(z+\bar z)+4=4$.
=> $16+2(z+\bar z)=0$, donc $z+\bar z=-8$
## 4.c Point commun unique | 0.25
$z+\bar z=2\,\mathrm{Re}(z)=-8$, donc $\mathrm{Re}(z)=-4$. Avec $|z|=4$, on a $\mathrm{Im}(z)=0$ et $z=-4=c$. Réciproquement, $|c+2|=2$ et $|c|=4$.
=> Les deux cercles se coupent en un seul point : $C(-4)$.
# Exercice 3 · Probabilités | 3
Tirage simultané de 3 boules parmi 10 : $\mathrm{card}\,\Omega=C_{10}^3=120$.
## 1 Aucune boule rouge | 0.75
=> Les 3 boules viennent des 6 boules non rouges : $p(A)=\frac{C_6^3}{120}=\frac{20}{120}=\frac16$
## 2 Trois blanches ou trois vertes | 0.75
=> $p(B)=\frac{C_3^3+C_3^3}{120}=\frac{2}{120}=\frac1{60}$
## 3 Exactement une boule rouge | 0.75
=> $p(C)=\frac{C_4^1\times C_6^2}{120}=\frac{4\times15}{120}=\frac12$
## 4 Au moins deux boules rouges | 0.75
? Le contraire de « au moins deux rouges » est « aucune rouge ou une seule rouge ».
=> $p(D)=1-p(A)-p(C)=1-\frac16-\frac12=\frac13$
# Exercice 4 · Calcul intégral et équation différentielle | 2.5
## 1.a Primitive et intégrale $I$ | 0.75
$(xe^x)'=e^x+xe^x=(x+1)e^x=h(x)$.
=> $I=\Big[xe^x\Big]_{-1}^0=0-(-e^{-1})=\frac1e$
## 1.b Intégrale $J$ | 0.75
On pose $u(x)=(x+1)^2$ et $v'(x)=e^x$, donc $u'(x)=2(x+1)$ et $v(x)=e^x$.
=> $J=\Big[(x+1)^2e^x\Big]_{-1}^0-2\int_{-1}^0(x+1)e^x\,dx=1-2I=1-\frac2e$
## 2.a Équation différentielle | 0.5
Équation caractéristique : $r^2-2r+1=0\iff(r-1)^2=0$, racine double $r=1$.
=> $y(x)=(\alpha x+\beta)e^x$ avec $\alpha,\beta\in\mathbb R$
## 2.b La fonction $h$ | 0.5
$h(x)=(x+1)e^x$ est de la forme précédente avec $\alpha=\beta=1$, donc $h$ est solution de $(E)$. De plus $h'(x)=(x+2)e^x$.
=> $h(0)=1$ et $h'(0)=2$ : $h$ est la solution cherchée.
# Problème · Fonction et suite | 8.5
## 1 Limites | 0.5
En $+\infty$ : $e^{\frac x2}-1\to+\infty$. En $-\infty$ : $e^{\frac x2}\to0$, donc $\left(e^{\frac x2}-1\right)^2\to1$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$ et $\lim\limits_{x\to-\infty}f(x)=-\infty$
## 2 Branche infinie en $+\infty$ | 0.5
=> $\frac{f(x)}{x}=\left(e^{\frac x2}-1\right)^2\to+\infty$ : $(C)$ admet une branche parabolique de direction l’axe des ordonnées.
## 3.a Asymptote en $-\infty$ | 0.5
$f(x)-x=x\left(e^x-2e^{\frac x2}\right)=xe^x-4\times\frac x2e^{\frac x2}$. Or $te^t\to0$ quand $t\to-\infty$.
=> $\lim\limits_{x\to-\infty}(f(x)-x)=0$ : la droite $(\Delta):y=x$ est asymptote à $(C)$ au voisinage de $-\infty$.
## 3.b Position relative | 0.75
$f(x)-x=xe^{\frac x2}\left(e^{\frac x2}-2\right)$, et $e^{\frac x2}-2\ge0\iff x\ge2\ln2=\ln4$.
|~ $x$ | $-\infty$ | | $0$ | | $\ln4$ | | $+\infty$ |
| $f(x)-x$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
=> $(C)$ est au-dessus de $(\Delta)$ sur $]-\infty,0]$ et $[\ln4,+\infty[$, et au-dessous sur $[0,\ln4]$. Elles se coupent aux points d’abscisses $0$ et $\ln4$.
## 4.a Dérivée | 0.5
=> $f'(x)=\left(e^{\frac x2}-1\right)^2+x\times2\times\frac12e^{\frac x2}\left(e^{\frac x2}-1\right)=\left(e^{\frac x2}-1\right)^2+xe^{\frac x2}\left(e^{\frac x2}-1\right)$
## 4.b Signe de $f'$ | 0.5
$x$ et $e^{\frac x2}-1$ ont toujours le même signe, donc $x\left(e^{\frac x2}-1\right)\ge0$. $f'(x)$ est une somme de deux termes positifs, nuls ensemble seulement en $0$.
=> $f'(x)\ge0$ sur $\mathbb R$, et $f'(x)=0$ seulement pour $x=0$.
## 4.c Tableau de variations | 0.25
|~ $x$ | $-\infty$ | | $0$ | | $+\infty$ |
| $f'(x)$ | | $+$ | $0$ | $+$ | |
| $f(x)$ | _$-\infty$ | $\nearrow$ | $0$ | $\nearrow$ | ^$+\infty$ |
## 5.a Dérivée seconde | 0.5
On écrit $f'(x)=\left(e^{\frac x2}-1\right)\left(e^{\frac x2}-1+xe^{\frac x2}\right)$ et on dérive le produit :
$$f''(x)=\frac12e^{\frac x2}\left((x+1)e^{\frac x2}-1\right)+\left(e^{\frac x2}-1\right)\times\frac12e^{\frac x2}(x+3)$$
$$=\frac12e^{\frac x2}\left[(x+1)e^{\frac x2}-1+(x+3)e^{\frac x2}-x-3\right]$$
=> $f''(x)=\frac12e^{\frac x2}\left[(2x+4)e^{\frac x2}-x-4\right]=\frac12e^{\frac x2}g(x)$
## 5.b Signe de $g$ | 0.5
=> $g(x)\ge0$ sur $]-\infty,\alpha]$ et sur $[0,+\infty[$ ; $g(x)\le0$ sur $[\alpha,0]$.
## 5.c Concavité | 0.5
$f''(x)$ a le signe de $g(x)$.
=> $(C)$ est convexe sur $]-\infty,\alpha]$ et sur $[0,+\infty[$, concave sur $[\alpha,0]$. Les points d’inflexion ont pour abscisses $\alpha$ et $0$.
## 6 Construction | 1
La tangente en $O$ est horizontale, car $f'(0)=0$.
@plot {"x":[-6,3],"y":[-6,4],"size":48,"f":[["x*(exp(x/2)-1)**2",[-6,3],"C",[2.15,3.6]],["x",[-6,3],"Δ",[2.7,2.35]]],"p":[[0,0,""],[1.386,1.386,"ln 4"],[-4.5,-3.6,"α"]]}
## 7.a Fonction réciproque | 0.5
=> $f$ est continue et strictement croissante sur $\mathbb R$, et $f(\mathbb R)=\mathbb R$ : elle admet une fonction réciproque $f^{-1}$ définie sur $\mathbb R$.
## 7.b Dérivée de $f^{-1}$ en $\ln4$ | 0.25
$e^{\frac{\ln4}2}=2$, donc $f(\ln4)=\ln4$ et $f'(\ln4)=1+2\ln4\ne0$.
=> $\left(f^{-1}\right)'(\ln4)=\frac{1}{f'(\ln4)}=\frac{1}{1+2\ln4}$
## 8.a Encadrement de $u_n$ | 0.5
**Initialisation.** $u_0=1$ et $\ln4\approx1{,}4$, donc $0<u_0<\ln4$.
**Hérédité.** Si $0<u_n<\ln4$, comme $f$ est strictement croissante : $f(0)<f(u_n)<f(\ln4)$, soit $0<u_{n+1}<\ln4$.
=> Pour tout $n\in\mathbb N$ : $0<u_n<\ln4$
## 8.b Suite décroissante | 0.5
=> D’après 3.b, $f(x)-x\le0$ sur $[0,\ln4]$. Donc $u_{n+1}-u_n=f(u_n)-u_n\le0$ : $(u_n)$ est décroissante.
## 8.c Convergence | 0.25
=> $(u_n)$ est décroissante et minorée par $0$ : elle converge.
## 8.d Limite | 0.5
$f$ est continue sur $[0,\ln4]$ et $f([0,\ln4])=[0,\ln4]$, donc la limite $\ell$ vérifie $f(\ell)=\ell$ : $\ell=0$ ou $\ell=\ln4$. Or $(u_n)$ est décroissante, donc $\ell\le u_0=1<\ln4$.
=> $\lim\limits_{n\to+\infty}u_n=0$
