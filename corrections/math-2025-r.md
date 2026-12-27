# Exercice 1 · Suites numériques | 3
## 1.a Autre écriture de $u_{n+1}$ | 0.25
=> $3-\frac{4}{2+u_n}=\frac{3(2+u_n)-4}{2+u_n}=\frac{3u_n+2}{2+u_n}=u_{n+1}$
## 1.b Encadrement par récurrence | 0.5
**Initialisation.** $u_0=\frac32$, donc $0<u_0<2$.
**Hérédité.** Supposons $0<u_n<2$. Alors $2<2+u_n<4$, donc $1<\frac{4}{2+u_n}<2$ et $1<3-\frac{4}{2+u_n}<2$, c’est-à-dire $1<u_{n+1}<2$.
=> Pour tout $n\in\mathbb N$ : $0<u_n<2$
## 2.a Différence de deux termes | 0.25
$$u_{n+1}-u_n=\frac{3u_n+2-2u_n-u_n^2}{2+u_n}=\frac{2+u_n-u_n^2}{2+u_n}$$
et $(1+u_n)(2-u_n)=2-u_n+2u_n-u_n^2=2+u_n-u_n^2$.
=> $u_{n+1}-u_n=\frac{(1+u_n)(2-u_n)}{2+u_n}$
## 2.b Monotonie et convergence | 0.5
D’après 1.b : $1+u_n>0$, $2-u_n>0$ et $2+u_n>0$, donc $u_{n+1}-u_n>0$.
=> $(u_n)$ est croissante et majorée par $2$ : elle converge.
## 2.c Une inégalité | 0.5
D’après 1.a : $2-u_{n+1}=\frac{4}{2+u_n}-1=\frac{2-u_n}{2+u_n}$, qui est strictement positif.
$(u_n)$ est croissante, donc $u_n\ge u_0=\frac32$ et $2+u_n\ge\frac72$, soit $\frac{1}{2+u_n}\le\frac27$.
=> $0<2-u_{n+1}\le\frac27(2-u_n)$
## 2.d Inégalité par récurrence | 0.5
**Initialisation.** $2-u_0=\frac12=\frac12\left(\frac27\right)^0$.
**Hérédité.** Si $2-u_n\le\frac12\left(\frac27\right)^n$, alors $2-u_{n+1}\le\frac27(2-u_n)\le\frac12\left(\frac27\right)^{n+1}$.
=> Pour tout $n\in\mathbb N$ : $0<2-u_n\le\frac12\left(\frac27\right)^n$
## 2.e Limite | 0.5
$-1<\frac27<1$, donc $\lim\limits_{n\to+\infty}\frac12\left(\frac27\right)^n=0$. D’après le théorème des gendarmes, $\lim\limits_{n\to+\infty}(2-u_n)=0$.
=> $\lim\limits_{n\to+\infty}u_n=2$
# Exercice 2 · Géométrie dans l’espace | 3
## 1.a Produit vectoriel | 0.5
$\overrightarrow{AB}(1,-1,-2)$ et $\overrightarrow{AC}(2,0,-2)$ :
$$\overrightarrow{AB}\wedge\overrightarrow{AC}=\begin{vmatrix}-1&0\\-2&-2\end{vmatrix}\vec i-\begin{vmatrix}1&2\\-2&-2\end{vmatrix}\vec j+\begin{vmatrix}1&2\\-1&0\end{vmatrix}\vec k=2\vec i-2\vec j+2\vec k$$
=> $\overrightarrow{AB}\wedge\overrightarrow{AC}=2\,\vec n\ne\vec0$ : $A$, $B$ et $C$ ne sont pas alignés.
## 1.b Plans parallèles | 0.25
$\vec n(1,-1,1)$ est normal au plan $(ABC)$ d’après 1.a, et normal à $(P):x-y+z-6=0$.
=> $(ABC)\parallel(P)$
## 2.a Distance et rayon | 0.5
$$d(A,(P))=\frac{|0-3+3-6|}{\sqrt{1+1+1}}=\frac{6}{\sqrt3}=2\sqrt3$$
Les deux plans sont parallèles et tangents à la même sphère, donc leur distance est le diamètre : $2R=d(A,(P))$.
=> $R=\sqrt3$
## 2.b Droite $(\Delta)$ | 0.25
$(\Delta)$ passe par $A(0,3,3)$ et est dirigée par $\vec n(1,-1,1)$.
=> $(\Delta):\ \begin{cases}x=t\\y=3-t\\z=3+t\end{cases}\quad(t\in\mathbb R)$
## 2.c Point $H$ | 0.5
Le centre de $(S)$ est sur la perpendiculaire à $(ABC)$ en $A$, qui est $(\Delta)$. Elle est aussi perpendiculaire à $(P)$, donc $H$ est l’intersection de $(\Delta)$ et de $(P)$.
$t-(3-t)+(3+t)-6=0\iff3t=6\iff t=2$.
=> $H(2,1,5)$
## 2.d Équation de $(S)$ | 0.5
$[AH]$ est un diamètre. Le centre est son milieu $\Omega\left(\frac{0+2}{2},\frac{3+1}{2},\frac{3+5}{2}\right)=(1,2,4)$, et $R^2=3$ :
$$(x-1)^2+(y-2)^2+(z-4)^2=3\iff x^2+y^2+z^2-2x-4y-8z+21-3=0$$
=> $(S):\ x^2+y^2+z^2-2x-4y-8z+18=0$
## 3 Intersection de $(BH)$ et $(S)$ | 0.5
$\overrightarrow{BH}(1,-1,4)$, donc $(BH):\ x=1+t,\ y=2-t,\ z=1+4t$. On remplace dans $(S)$ :
$$t^2+(-t)^2+(4t-3)^2=3\iff18t^2-24t+6=0\iff3t^2-4t+1=0\iff t=1\text{ ou }t=\tfrac13$$
=> Les points d’intersection sont $H(2,1,5)$ et $K\left(\frac43,\frac53,\frac73\right)$.
# Exercice 3 · Nombres complexes | 3,5
## 1 Module et argument de $a$ | 0.5
$|a|=\sqrt{\frac34+\frac14}=1$, avec $\cos\frac{5\pi}{6}=-\frac{\sqrt3}{2}$ et $\sin\frac{5\pi}{6}=\frac12$.
=> $|a|=1$ et $\arg(a)\equiv\frac{5\pi}{6}\ [2\pi]$
## 2 Triangle $ACD$ | 0.75
$c=1+a=\frac{2-\sqrt3}{2}+\frac12i$ et $d=\bar c$, donc $c-d=2i\,\mathrm{Im}(c)=i$. De plus $c-a=1$.
$\frac{c-d}{c-a}=\frac i1=i$. Donc $\frac{CD}{CA}=|i|=1$ et $\left(\overrightarrow{CA},\overrightarrow{CD}\right)\equiv\arg(i)\equiv\frac\pi2\ [2\pi]$.
=> $ACD$ est isocèle et rectangle en $C$.
## 3.a Deux différences | 0.5
$d-a=\frac{2-\sqrt3}{2}-\frac12i+\frac{\sqrt3}{2}-\frac12i=1-i$.
$b-d=\frac{1-2+\sqrt3}{2}+\frac{-\sqrt3+1}{2}i=\frac{\sqrt3-1}{2}-\frac{\sqrt3-1}{2}i$.
=> $d-a=1-i$ et $b-d=\frac{\sqrt3-1}{2}(1-i)$
## 3.b Points alignés | 0.25
=> $b-d=\frac{\sqrt3-1}{2}(d-a)$, donc $\overrightarrow{DB}=\frac{\sqrt3-1}{2}\overrightarrow{AD}$ : $A$, $D$ et $B$ sont alignés.
## 4.a Nature de $R$ | 0.5
$a=e^{i\frac{5\pi}{6}}$, donc $z'=e^{i\frac{5\pi}{6}}z$.
=> $R$ est la rotation de centre $O$ et d’angle $\frac{5\pi}{6}$.
## 4.b Image de $D$ | 0.5
$d=\bar c=1+\bar a$, donc $ad=a+a\bar a=a+|a|^2=a+1=c$.
=> $ad=c$, donc $R(D)=C$.
## 4.c Argument de $c$ | 0.5
$c=ad$ et $d=\bar c$ : $\arg(c)\equiv\arg(a)+\arg(d)\equiv\frac{5\pi}{6}-\arg(c)\ [2\pi]$, donc $2\arg(c)\equiv\frac{5\pi}{6}\ [2\pi]$ et $\arg(c)\equiv\frac{5\pi}{12}\ [\pi]$.
Or $\mathrm{Re}(c)=\frac{2-\sqrt3}{2}>0$ et $\mathrm{Im}(c)=\frac12>0$ : un argument de $c$ est dans $\left]0,\frac\pi2\right[$.
=> $\arg(c)\equiv\frac{5\pi}{12}\ [2\pi]$
! En divisant par 2, on passe de $[2\pi]$ à $[\pi]$ : il reste deux possibilités, et le signe de la partie réelle permet de choisir.
# Exercice 4 · Probabilités | 2,5
? Tirage successif sans remise de 2 boules parmi 7 : $\mathrm{card}\,\Omega=A_7^2=7\times6=42$.
## 1.a Probabilité de $G$ | 0.5
Deux boules blanches :
=> $p(G)=\frac{A_4^2}{42}=\frac{12}{42}=\frac27$
## 1.b Probabilité de $Z$ | 0.5
Deux couleurs différentes : (blanche, noire) ou (noire, blanche).
=> $p(Z)=\frac{4\times3+3\times4}{42}=\frac{24}{42}=\frac47$
## 2.a Probabilité de $N_1\cap B_2$ | 0.5
=> $p(N_1\cap B_2)=\frac{3\times4}{42}=\frac{12}{42}=\frac27$
## 2.b Probabilité de $B_2$ | 0.5
La première boule est blanche ou noire :
=> $p(B_2)=p(B_1\cap B_2)+p(N_1\cap B_2)=\frac{4\times3}{42}+\frac{3\times4}{42}=\frac{24}{42}=\frac47$
## 2.c Probabilité conditionnelle | 0.5
« Noter 0 et la deuxième est blanche » veut dire « la première est noire et la deuxième est blanche » : $Z\cap B_2=N_1\cap B_2$.
=> $p_{B_2}(Z)=\frac{p(N_1\cap B_2)}{p(B_2)}=\frac{2/7}{4/7}=\frac12$
# Problème · Étude d’une fonction | 8
## 1 Deux images | 0.5
=> $f(0)=-1+\frac43=\frac13$ et $f(\ln2)=\ln2-1+\frac{4}{2+2}=\ln2$
## 2.a Limites | 0.5
$\lim\limits_{x\to+\infty}\frac{4}{e^x+2}=0$ et $\lim\limits_{x\to-\infty}\frac{4}{e^x+2}=\frac42=2$.
=> $\lim\limits_{x\to+\infty}f(x)=+\infty$ et $\lim\limits_{x\to-\infty}f(x)=-\infty$
## 2.b Asymptote en $+\infty$ | 0.5
=> $\lim\limits_{x\to+\infty}\left[f(x)-(x-1)\right]=\lim\limits_{x\to+\infty}\frac{4}{e^x+2}=0$ : la droite $y=x-1$ est asymptote oblique au voisinage de $+\infty$.
## 3.a Autre écriture | 0.25
=> $x+1-\frac{2e^x}{e^x+2}=x-1+\frac{2(e^x+2)-2e^x}{e^x+2}=x-1+\frac{4}{e^x+2}=f(x)$
## 3.b Asymptote en $-\infty$ | 0.5
$\lim\limits_{x\to-\infty}e^x=0$, donc $\lim\limits_{x\to-\infty}\frac{e^x}{e^x+2}=0$.
=> $\lim\limits_{x\to-\infty}\left[f(x)-(x+1)\right]=0$ : la droite $y=x+1$ est asymptote oblique au voisinage de $-\infty$.
## 3.c Encadrement | 0.5
$e^x>0$, donc $e^x+2>2$ et $0<\frac{4}{e^x+2}<2$. On retranche 1 :
=> $-1<f(x)-x<1$ pour tout $x\in\mathbb R$
## 4.a Dérivée | 0.5
$$f'(x)=1-\frac{4e^x}{(e^x+2)^2}=\frac{e^{2x}+4e^x+4-4e^x}{(e^x+2)^2}$$
=> $f'(x)=\frac{e^{2x}+4}{(e^x+2)^2}$
## 4.b Monotonie | 0.25
=> $e^{2x}+4>0$, donc $f'(x)>0$ : $f$ est strictement croissante sur $\mathbb R$.
## 5.a Équation $f(x)=m$ | 0.5
$f$ est continue et strictement croissante sur $\mathbb R$, et $f(\mathbb R)=\left]\lim\limits_{-\infty}f,\lim\limits_{+\infty}f\right[=\mathbb R$.
=> Pour tout $m\in\mathbb R$, l’équation $f(x)=m$ admet une solution unique dans $\mathbb R$.
## 5.b Encadrement de $\alpha$ | 0.5
$f(-1)=-2+\frac{4}{e^{-1}+2}\approx-0{,}31<0$ et $f(0)=\frac13>0$, donc $-1<\alpha<0$.
$f(\alpha)=0\iff\frac{4}{e^\alpha+2}=1-\alpha\iff e^\alpha+2=\frac{4}{1-\alpha}\iff e^\alpha=\frac{4-2(1-\alpha)}{1-\alpha}$.
=> $e^\alpha=\frac{2(1+\alpha)}{1-\alpha}$
## 6.a Dérivée seconde | 0.5
On dérive $f'(x)=1-\frac{4e^x}{(e^x+2)^2}$ :
$$f''(x)=-4\,\frac{e^x(e^x+2)^2-2e^x(e^x+2)e^x}{(e^x+2)^4}=-4\,\frac{e^x(e^x+2-2e^x)}{(e^x+2)^3}$$
=> $f''(x)=\frac{4e^x(e^x-2)}{(e^x+2)^3}$
! La copie du sujet écrit $(e^x+2)^2$ au dénominateur. Le calcul donne la puissance **3** : c’est une faute de frappe dans la copie. Le signe de $f^{\prime\prime}$ et la suite ne changent pas.
## 6.b Signe de $e^x-2$ | 0.25
=> $e^x-2<0$ si $x<\ln2$, $\ e^x-2=0$ si $x=\ln2$, $\ e^x-2>0$ si $x>\ln2$
## 6.c Point d’inflexion | 0.5
$f''(x)$ a le signe de $e^x-2$ : elle s’annule en $\ln2$ en changeant de signe.
=> $(C_f)$ admet le point d’inflexion $I(\ln2,\ln2)$.
## 6.d Tangente en $\ln2$ | 0.5
$f'(\ln2)=\frac{4+4}{(2+2)^2}=\frac12$ et $f(\ln2)=\ln2$, donc $y=\frac12(x-\ln2)+\ln2$.
=> $y=\frac12x+\frac{\ln2}{2}$
## 7 Construction | 0.75
On trace d’abord les deux asymptotes, puis le point $I(\ln2,\ln2)$ avec sa tangente, et les points $\left(0,\frac13\right)$ et $(\alpha,0)$ avec $\alpha\approx-0{,}55$.
@plot {"x":[-4,4],"y":[-3,3],"size":46,"f":[["x-1+4/(exp(x)+2)",[-4,4],"Cf",[1.5,1.55]],["x-1",[-4,4],"y = x − 1",[2.3,0.85]],["x+1",[-4,4],"y = x + 1",[-3.95,-1.7]],["x/2+log(2)/2",[-0.9,2.3],"T",[2.35,1.6]]],"p":[[0.6931,0.6931,"I"],[-0.554,0,"α"]]}
## 8.a Calcul d’une intégrale | 0.5
? Fais apparaître la forme $\frac{u'}{u}$ : $\frac{1}{e^x+2}=\frac12\left(1-\frac{e^x}{e^x+2}\right)$.
$$\int_0^{\ln2}\frac{dx}{e^x+2}=\frac12\left[x-\ln(e^x+2)\right]_0^{\ln2}=\frac12(\ln2-\ln4+\ln3)$$
=> $\int_0^{\ln2}\frac{1}{e^x+2}\,dx=\frac12\ln\left(\frac32\right)$
## 8.b Aire | 0.5
$f(x)-(x-1)=\frac{4}{e^x+2}>0$ : $(C_f)$ est au-dessus de la droite $y=x-1$.
=> $\mathcal A=\int_0^{\ln2}\frac{4}{e^x+2}\,dx=4\times\frac12\ln\left(\frac32\right)=2\ln\left(\frac32\right)$ unités d’aire
