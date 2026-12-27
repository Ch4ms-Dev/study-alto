// Full lessons, one per id. Line marks: "# " title, "= " definition, "* " result to know, "> " worked example, "? " tip, "! " trap; anything else is plain text.
const r = String.raw;
const text = {
math0: r`# 1. Continuité en un point
= $f$ est continue en $a$ si $\lim_{x\to a}f(x)=f(a)$. Elle est continue à droite si $\lim_{x\to a^+}f(x)=f(a)$, à gauche si $\lim_{x\to a^-}f(x)=f(a)$.
* $f$ est continue en $a$ si et seulement si elle est continue à droite et à gauche en $a$.
> $f(x)=\frac{x^2-4}{x-2}$ si $x\neq2$ et $f(2)=4$. Pour $x\neq2$, $f(x)=x+2$, donc $\lim_{x\to2}f(x)=4=f(2)$ : $f$ est continue en 2.
? Si la formule change en $a$, calcule trois nombres : la limite à gauche, la limite à droite et $f(a)$. Il faut les trois égaux.
# 2. Continuité sur un intervalle
* Les polynômes, $\sin$ et $\cos$ sont continus sur $\mathbb R$ ; une fraction rationnelle l’est sur chaque intervalle de son domaine ; $x\mapsto\sqrt x$ l’est sur $[0,+\infty[$.
* Somme, produit et composée de fonctions continues sont continus ; $\frac uv$ aussi là où $v\neq0$ ; $\sqrt u$ aussi là où $u\geq0$.
? Phrase à écrire : « $f$ est continue sur $I$ comme quotient de deux fonctions continues dont le dénominateur ne s’annule pas ».
# 3. Calculer une limite
Les formes indéterminées sont $\frac00$, $\frac\infty\infty$, $0\times\infty$ et $+\infty-\infty$.
* À l’infini, un polynôme a la limite de son terme de plus haut degré ; une fraction rationnelle, celle du quotient des termes de plus haut degré.
* $\lim_{x\to0}\frac{\sin x}{x}=1$ ; $\lim_{x\to0}\frac{\tan x}{x}=1$ ; $\lim_{x\to0}\frac{1-\cos x}{x^2}=\frac12$
> $\sqrt{x^2+x}-x=\frac{x}{\sqrt{x^2+x}+x}=\frac{1}{\sqrt{1+\frac1x}+1}$ pour $x>0$. La limite en $+\infty$ est $\frac12$.
! $\sqrt{x^2}=|x|$. En $-\infty$, on a donc $\sqrt{x^2}=-x$.
# 4. Théorème des valeurs intermédiaires (TVI)
* Si $f$ est continue sur $[a,b]$ et si $k$ est compris entre $f(a)$ et $f(b)$, l’équation $f(x)=k$ a au moins une solution dans $[a,b]$.
* Si $f$ est continue et strictement monotone sur $[a,b]$ avec $f(a)\times f(b)<0$, l’équation $f(x)=0$ a une solution unique $\alpha$ dans $]a,b[$.
> $f(x)=x^3+x-1$ : $f'(x)=3x^2+1>0$, donc $f$ est continue et strictement croissante. $f(0)=-1$ et $f(1)=1$ : il existe un unique $\alpha\in]0,1[$ tel que $f(\alpha)=0$. Comme $f(0{,}5)=-0{,}375<0$, on a $0{,}5<\alpha<1$ (dichotomie).
! Pour écrire « unique », il faut dire « strictement monotone ». Sans ce mot, tu perds des points.
# 5. Fonction réciproque
* Si $f$ est continue et strictement monotone sur $I$, elle a une réciproque $f^{-1}$ définie sur $J=f(I)$, avec $f^{-1}(x)=y\iff f(y)=x$, pour $x\in J$ et $y\in I$.
* $f^{-1}$ est continue sur $J$, varie dans le même sens que $f$, et les deux courbes sont symétriques par rapport à la droite $y=x$ (repère orthonormé).
> $f(x)=x^2-2x$ sur $[1,+\infty[$ : $J=[-1,+\infty[$. De $y^2-2y=x$ on tire $(y-1)^2=x+1$, et $y\geq1$ donne $f^{-1}(x)=1+\sqrt{x+1}$.
# 6. Racine n-ième
= Pour $x\geq0$ et $n\geq1$, $\sqrt[n]{x}$ est l’unique réel positif $y$ tel que $y^n=x$. On note $\sqrt[n]{x^m}=x^{\frac mn}$ pour $x>0$.
* $\sqrt[n]{a}\times\sqrt[n]{b}=\sqrt[n]{ab}$ ; $\sqrt[n]{\sqrt[m]{a}}=\sqrt[nm]{a}$ ; $(\sqrt[n]{a})^m=\sqrt[n]{a^m}$
? Avec une racine cubique, l’expression conjuguée vient de $a^3-b^3=(a-b)(a^2+ab+b^2)$.`,
math3: r`# 1. Nombre dérivé et tangente
= $f$ est dérivable en $a$ si $\lim_{x\to a}\frac{f(x)-f(a)}{x-a}$ est un nombre réel. Ce nombre est $f'(a)$.
* Équation de la tangente en $a$ : $y=f'(a)(x-a)+f(a)$
* Si $f$ est dérivable en $a$, elle est continue en $a$. La réciproque est fausse : $|x|$ est continue en 0 mais pas dérivable en 0.
Si les nombres dérivés à droite et à gauche sont différents, la courbe a deux demi-tangentes : c’est un point anguleux. Si la limite est infinie, la courbe a une demi-tangente verticale.
> $f(x)=\sqrt x$ en 0 : $\frac{\sqrt x}{x}=\frac1{\sqrt x}\to+\infty$. $f$ n’est pas dérivable à droite en 0, et la courbe a une demi-tangente verticale dirigée vers le haut.
# 2. Calculer une dérivée
* $(u+v)'=u'+v'$ ; $(uv)'=u'v+uv'$ ; $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$ ; $\left(\frac1u\right)'=-\frac{u'}{u^2}$
* $(u^n)'=n\,u'\,u^{n-1}$ ; $(\sqrt u)'=\frac{u'}{2\sqrt u}$ ; $(\sin x)'=\cos x$ ; $(\cos x)'=-\sin x$ ; $(\tan x)'=1+\tan^2x$
* Composée : $(f\circ u)'(x)=u'(x)\times f'(u(x))$
* Réciproque : si $f'(a)\neq0$ et $b=f(a)$, alors $(f^{-1})'(b)=\frac1{f'(a)}$
> $f(x)=\frac{2x-1}{x+1}$ : $f'(x)=\frac{2(x+1)-(2x-1)}{(x+1)^2}=\frac{3}{(x+1)^2}$
# 3. Variations et extremums
* $f'>0$ sur $I$ (sauf peut-être en des points isolés) : $f$ est strictement croissante. $f'<0$ : strictement décroissante. $f'=0$ sur $I$ : constante.
* $f$ a un extremum en $a$ si $f'$ s’annule en $a$ en changeant de signe.
! $f'(a)=0$ ne suffit pas : $x^3$ a une dérivée nulle en 0, mais aucun extremum.
? Laisse $f'(x)$ factorisée. Tu cherches son signe, pas une forme développée.
# 4. Branches infinies
* $\lim_{x\to a}f(x)=\pm\infty$ : asymptote verticale $x=a$. $\lim_{x\to+\infty}f(x)=L$ : asymptote horizontale $y=L$.
* $\lim_{x\to+\infty}[f(x)-(ax+b)]=0$ : asymptote oblique $y=ax+b$.
Si $f(x)\to\pm\infty$, calcule d’abord $\frac{f(x)}x$ :
* Limite 0 : branche parabolique de direction $(Ox)$.
* Limite infinie : branche parabolique de direction $(Oy)$.
* Limite $a\neq0$ : calcule $f(x)-ax$. Si la limite est $b$, asymptote $y=ax+b$ ; si elle est infinie, branche parabolique de direction $y=ax$.
> $f(x)=x+1+\frac1x$ : $f(x)-(x+1)=\frac1x\to0$, donc $y=x+1$ est asymptote oblique. En $+\infty$, $\frac1x>0$ : la courbe est au-dessus.
# 5. Convexité, symétries, position
* $f''\geq0$ : courbe convexe. $f''\leq0$ : concave. $f''$ s’annule et change de signe en $a$ : point d’inflexion.
* Axe $x=a$ : $f(2a-x)=f(x)$. Centre $A(a,b)$ : $f(2a-x)+f(x)=2b$.
* Position par rapport à $y=ax+b$ : étudie le signe de $f(x)-(ax+b)$.
# 6. Plan d’une étude complète
Domaine, parité, limites, branches infinies, dérivée, signe, tableau de variations, points particuliers, puis courbe.
? Sur la courbe, trace d’abord les asymptotes et les tangentes horizontales. Le reste suit.`,
math5: r`# 1. Vocabulaire
= $(u_n)$ est majorée par $M$ si $u_n\leq M$ pour tout $n$, minorée par $m$ si $u_n\geq m$, bornée si elle est les deux.
* $u_{n+1}-u_n\geq0$ : croissante. $u_{n+1}-u_n\leq0$ : décroissante.
# 2. Suites arithmétiques et géométriques
* Arithmétique : $u_{n+1}=u_n+r$ ; $u_n=u_p+(n-p)r$ ; $u_p+\dots+u_n=(n-p+1)\,\frac{u_p+u_n}2$
* Géométrique : $u_{n+1}=q\,u_n$ ; $u_n=u_p\,q^{n-p}$ ; $u_p+\dots+u_n=u_p\,\frac{1-q^{n-p+1}}{1-q}$ si $q\neq1$
! De $u_p$ à $u_n$, il y a $n-p+1$ termes, pas $n-p$.
# 3. Récurrence
Trois temps : initialisation (vrai au premier rang), hérédité (vrai au rang $n$, donc vrai au rang $n+1$), conclusion.
> $u_0=1$ et $u_{n+1}=\sqrt{u_n+2}$. Montrons $0\leq u_n\leq2$. Vrai pour $u_0=1$. Si $0\leq u_n\leq2$, alors $2\leq u_n+2\leq4$, donc $\sqrt2\leq u_{n+1}\leq2$, et la propriété reste vraie.
# 4. Limites
* $\lim q^n=0$ si $-1<q<1$ ; $\lim q^n=+\infty$ si $q>1$ ; $\lim q^n=1$ si $q=1$ ; pas de limite si $q\leq-1$.
* $\lim n^\alpha=+\infty$ si $\alpha>0$, et $0$ si $\alpha<0$ ($\alpha$ rationnel).
* Gendarmes : si $v_n\leq u_n\leq w_n$ et si $v_n$ et $w_n$ tendent vers $L$, alors $u_n\to L$. De même, $|u_n-L|\leq v_n$ avec $v_n\to0$ donne $u_n\to L$.
* Toute suite croissante et majorée converge ; toute suite décroissante et minorée converge.
! « Croissante et majorée par 2 » prouve la convergence, pas que la limite est 2.
# 5. Suite $u_{n+1}=f(u_n)$
* Si $f$ est continue sur $I$, $f(I)\subset I$, $u_0\in I$ et si $(u_n)$ converge vers $L\in I$, alors $f(L)=L$.
> Suite précédente : $(u_n)$ est croissante, car $u_{n+1}-u_n=\frac{(2-u_n)(1+u_n)}{\sqrt{u_n+2}+u_n}\geq0$. Elle est majorée par 2, donc elle converge. $L=\sqrt{L+2}$ donne $L^2-L-2=0$, d’où $L=2$, car $L\geq0$.
# 6. Suite auxiliaire
> $u_0=5$, $u_{n+1}=\frac12u_n+1$. On pose $v_n=u_n-2$ : $v_{n+1}=\frac12u_n-1=\frac12v_n$. Donc $v_n=3\left(\frac12\right)^n$, $u_n=2+3\left(\frac12\right)^n$ et $\lim u_n=2$.
? Pour prouver que $(v_n)$ est géométrique, exprime $v_{n+1}$ avec $u_n$, puis fais apparaître $v_n$.
? À l’examen, chaque question sert à la suivante. Bloqué sur une démonstration ? Admets le résultat et continue.`,
math6: r`# 1. Définition
= $F$ est une primitive de $f$ sur $I$ si $F$ est dérivable sur $I$ et $F'(x)=f(x)$ pour tout $x$ de $I$.
* Toute fonction continue sur $I$ a des primitives sur $I$. Elles sont toutes de la forme $F+c$, avec $c$ réel.
* Une seule primitive vérifie une condition donnée $F(x_0)=y_0$.
# 2. Primitives usuelles
* $k\;\to\;kx$ ; $x^r\;\to\;\frac{x^{r+1}}{r+1}$ pour $r$ rationnel, $r\neq-1$
* $\frac1{x^2}\;\to\;-\frac1x$ ; $\frac1{\sqrt x}\;\to\;2\sqrt x$
* $\cos x\;\to\;\sin x$ ; $\sin x\;\to\;-\cos x$ ; $1+\tan^2x\;\to\;\tan x$
* $\cos(ax+b)\;\to\;\frac1a\sin(ax+b)$ ; $\sin(ax+b)\;\to\;-\frac1a\cos(ax+b)$, avec $a\neq0$
# 3. Formes à reconnaître
* $u'u^r\;\to\;\frac{u^{r+1}}{r+1}$, avec $r\neq-1$
* $\frac{u'}{u^2}\;\to\;-\frac1u$ ; $\frac{u'}{\sqrt u}\;\to\;2\sqrt u$
* Après les leçons ln et exp : $\frac{u'}u\;\to\;\ln|u|$ ; $u'e^u\;\to\;e^u$
> $f(x)=x(x^2+1)^3$. On pose $u=x^2+1$, $u'=2x$ : $f=\frac12u'u^3$, donc $F(x)=\frac{(x^2+1)^4}8+c$.
> $f(x)=\frac{x}{\sqrt{x^2+1}}=\frac{u'}{2\sqrt u}$, donc $F(x)=\sqrt{x^2+1}+c$.
# 4. Trouver la bonne constante
> $f(x)=2x+3$ et $F(1)=0$ : $F(x)=x^2+3x+c$ ; $1+3+c=0$, donc $c=-4$.
! La primitive d’un produit n’est pas le produit des primitives. Cherche une forme $u'u^r$ ou développe.
? Dérive toujours ton résultat : dix secondes, et l’erreur de coefficient disparaît.`,
math7: r`# 1. Définition et signe
= $\ln$ est la primitive de $x\mapsto\frac1x$ sur $]0,+\infty[$ qui s’annule en 1.
* $\ln1=0$ ; $\ln e=1$ avec $e\approx2{,}718$ ; $\ln$ est strictement croissante sur $]0,+\infty[$.
* $\ln x<0$ si $0<x<1$ ; $\ln x>0$ si $x>1$
# 2. Propriétés algébriques
Pour $a>0$, $b>0$ et $r$ rationnel :
* $\ln(ab)=\ln a+\ln b$ ; $\ln\frac ab=\ln a-\ln b$ ; $\ln\frac1a=-\ln a$ ; $\ln a^r=r\ln a$ ; $\ln\sqrt a=\frac12\ln a$
! $\ln(a+b)$ ne se simplifie pas. Et $\ln(x^2)=2\ln|x|$, pas $2\ln x$, si $x$ peut être négatif.
# 3. Équations et inéquations
* $\ln a=\ln b\iff a=b$ ; $\ln a<\ln b\iff a<b$ ; $\ln x=k\iff x=e^k$
> $\ln(x-1)+\ln(x+1)=\ln3$. Domaine : $x>1$. On obtient $x^2-1=3$, donc $x=\pm2$. Seul $x=2$ est dans le domaine.
? Écris le domaine avant tout calcul, puis vérifie chaque solution.
# 4. Limites
* $\lim_{x\to0^+}\ln x=-\infty$ ; $\lim_{x\to+\infty}\ln x=+\infty$
* $\lim_{x\to+\infty}\frac{\ln x}{x^r}=0$ ; $\lim_{x\to0^+}x^r\ln x=0$, avec $r>0$
* $\lim_{x\to1}\frac{\ln x}{x-1}=1$ ; $\lim_{x\to0}\frac{\ln(1+x)}x=1$
> $\lim_{x\to+\infty}\frac{\ln x}{\sqrt x}$ : on pose $t=\sqrt x$, donc $\ln x=2\ln t$. On trouve $2\,\frac{\ln t}t\to0$.
# 5. Dérivée et primitives
* $(\ln|u|)'=\frac{u'}u$ là où $u\neq0$. Les primitives de $\frac{u'}u$ sont $\ln|u|+c$.
> $f(x)=\ln(x^2+1)$ : $f'(x)=\frac{2x}{x^2+1}$, du signe de $x$.
> $f(x)=x\ln x$ : $f'(x)=\ln x+1$, qui s’annule en $\frac1e$. Le minimum vaut $-\frac1e$.
# 6. Logarithme décimal
* $\log x=\frac{\ln x}{\ln10}$ ; $\log10^n=n$. C’est celui du pH en chimie.
? Dans un problème, factorise par $x$ les expressions comme $x-\ln x=x\left(1-\frac{\ln x}x\right)$ pour lever $\infty-\infty$.`,
math8: r`# 1. Forme algébrique
= $z=a+ib$ avec $i^2=-1$ ; $a=\mathrm{Re}(z)$ et $b=\mathrm{Im}(z)$ sont réels.
* $z$ est réel si $b=0$, imaginaire pur si $a=0$. Deux complexes sont égaux si leurs parties réelles et leurs parties imaginaires sont égales.
# 2. Conjugué et module
* $\bar z=a-ib$ ; $\overline{z+z'}=\bar z+\bar z'$ ; $\overline{zz'}=\bar z\,\bar z'$ ; $z\bar z=a^2+b^2$
* $|z|=\sqrt{a^2+b^2}$ ; $|zz'|=|z||z'|$ ; $\left|\frac z{z'}\right|=\frac{|z|}{|z'|}$
* $z$ réel $\iff\bar z=z$ ; $z$ imaginaire pur $\iff\bar z=-z$
> $\frac{2+i}{1-i}=\frac{(2+i)(1+i)}{2}=\frac{1+3i}2$
? Un complexe au dénominateur ? Multiplie en haut et en bas par son conjugué.
# 3. Forme trigonométrique
* $z=r(\cos\theta+i\sin\theta)=[r,\theta]$ avec $r=|z|$, $\cos\theta=\frac ar$ et $\sin\theta=\frac br$, pour $z\neq0$.
* $\arg(zz')\equiv\arg z+\arg z'\;[2\pi]$ ; $\arg\frac z{z'}\equiv\arg z-\arg z'\;[2\pi]$ ; $\arg z^n\equiv n\arg z\;[2\pi]$ ; $\arg\bar z\equiv-\arg z\;[2\pi]$
> $z=1+i\sqrt3$ : $|z|=2$, $\cos\theta=\frac12$, $\sin\theta=\frac{\sqrt3}2$. Donc $z=\left[2,\frac\pi3\right]$ et $z^6=[2^6,2\pi]=64$.
! Utilise le cosinus et le sinus. $\tan\theta$ seule ne distingue pas $\theta$ de $\theta+\pi$.
# 4. Géométrie
Soit $A$, $B$, $C$, $D$ d’affixes $a$, $b$, $c$, $d$, distincts quand il le faut.
* $\overrightarrow{AB}$ a pour affixe $b-a$ ; $AB=|b-a|$ ; le milieu de $[AB]$ a pour affixe $\frac{a+b}2$.
* $\left(\overrightarrow{AB},\overrightarrow{AC}\right)\equiv\arg\frac{c-a}{b-a}\;[2\pi]$
* $A$, $B$, $C$ alignés $\iff\frac{c-a}{b-a}$ réel. $(AB)\perp(CD)\iff\frac{d-c}{b-a}$ imaginaire pur.
* $\frac{c-a}{b-a}=i$ ou $-i$ : triangle rectangle isocèle en $A$. $\left[1,\pm\frac\pi3\right]$ : triangle équilatéral.
> $a=1$, $b=3$, $c=1+2i$ : $\frac{c-a}{b-a}=\frac{2i}2=i$. Le module 1 donne $AC=AB$, l’argument $\frac\pi2$ donne l’angle droit en $A$.
? Avec un quotient, le module parle des longueurs et l’argument parle de l’angle. Écris les deux phrases.
# 5. Ensembles de points
* $|z-a|=r$ avec $r>0$ : cercle de centre $A$ et de rayon $r$. $|z-a|=|z-b|$ : médiatrice de $[AB]$.`,
pc0: r`# 1. Onde mécanique progressive
= Une onde mécanique progressive est le phénomène de propagation d’une perturbation dans un milieu matériel élastique, sans transport de matière mais avec transport d’énergie.
* Transversale : la perturbation est perpendiculaire à la direction de propagation (corde, surface de l’eau).
* Longitudinale : la perturbation est parallèle à la direction de propagation (ressort comprimé, son).
Une onde a une dimension sur une corde, deux à la surface de l’eau, trois pour le son.
! Le son est une onde mécanique : il ne se propage pas dans le vide.
# 2. Célérité
* $v=\frac d{\Delta t}$ en $\mathrm{m\cdot s^{-1}}$
La célérité dépend du milieu : élasticité, inertie, température, état physique. Elle ne dépend pas de la forme ni de l’amplitude du signal dans un milieu non dispersif. En général, le son va plus vite dans les solides que dans les liquides, et plus vite dans les liquides que dans les gaz.
* Corde tendue : $v=\sqrt{\frac T\mu}$, avec la tension $T$ en N et la masse linéique $\mu=\frac mL$ en $\mathrm{kg\cdot m^{-1}}$.
Deux ondes qui se croisent se superposent, puis continuent sans se modifier.
# 3. Retard temporel
= Un point $M$ reproduit le mouvement de la source $S$ avec un retard $\tau$.
* $\tau=\frac{SM}v$ ; $y_M(t)=y_S(t-\tau)$
> Deux micros distants de $d=1{,}7$ m captent un son avec un décalage de 5,0 ms. $v=\frac{1{,}7}{5{,}0\times10^{-3}}=340\ \mathrm{m\cdot s^{-1}}$.
# 4. Lire et dessiner l’aspect de la corde
Le front d’onde est à $x_f=v\,t$. La longueur du signal est $\ell=v\,\Delta t$, où $\Delta t$ est la durée du mouvement de la source.
? Sur l’aspect de la corde, le front est le premier mouvement de la source : lis la courbe $y_S(t)$ à l’envers.
? Pour le sens du mouvement d’un point, décale un peu l’onde dans le sens de propagation et regarde si le point monte ou descend.
! Axe en mètres : aspect de la corde à un instant. Axe en secondes : mouvement d’un point. Regarde l’axe avant de lire.`,
pc1: r`# 1. Double périodicité
= Une onde progressive est périodique si la perturbation de chaque point se répète à l’identique à intervalles de temps égaux. Elle est sinusoïdale si ce mouvement est une fonction sinusoïdale du temps.
= La période $T$ est la plus petite durée après laquelle un point retrouve le même état. La longueur d’onde $\lambda$ est la distance parcourue par l’onde pendant une période.
* $\lambda=v\,T=\frac vN$ ; $N=\frac1T$ en hertz
! La fréquence est imposée par la source. Quand le milieu change, $v$ et $\lambda$ changent, mais $N$ reste la même.
# 2. Comparer deux points
* $SM=k\,\lambda$ : les points vibrent en phase ($k$ entier).
* $SM=(2k+1)\frac\lambda2$ : ils vibrent en opposition de phase.
> $v=12\ \mathrm{m\cdot s^{-1}}$ et $N=50$ Hz : $\lambda=\frac{12}{50}=0{,}24$ m. Deux points distants de 0,72 m sont en phase, car $\frac{0{,}72}{0{,}24}=3$.
? Calcule toujours le rapport $\frac d\lambda$ : entier, en phase ; demi-entier, en opposition.
# 3. Stroboscope
* Immobilité apparente : $N=k\,N_e$, donc la plus grande fréquence des éclairs est $N_e=N$.
* $N_e$ un peu plus petite que $N$ : ralenti apparent dans le sens réel. $N_e$ un peu plus grande : ralenti dans le sens inverse.
# 4. Son et ultrasons
* Sons audibles : environ de 20 Hz à 20 kHz. Au-delà : ultrasons.
Sur l’oscilloscope : $T$ = nombre de divisions × sensibilité horizontale. Pour deux récepteurs que l’on éloigne, chaque retour en phase correspond à un déplacement de $\lambda$.
* Écho (sonar, échographie) : $d=\frac{v\,\Delta t}2$
! Dans un écho, l’onde fait l’aller et le retour. N’oublie pas le 2.
# 5. Diffraction et dispersion
* La diffraction se voit quand la largeur $a$ de l’ouverture est du même ordre que $\lambda$ ou plus petite. L’onde diffractée garde $\lambda$, $N$ et $v$.
= Un milieu est dispersif si la célérité de l’onde y dépend de la fréquence. L’air n’est pas dispersif pour le son ; la surface de l’eau l’est.
? Pour prouver qu’un milieu est dispersif, calcule $v=\lambda N$ pour deux fréquences et compare.`,
pc2: r`# 1. La lumière est une onde
La lumière donne une figure de diffraction : elle a un aspect ondulatoire. C’est une onde électromagnétique, qui se propage aussi dans le vide.
* Dans le vide : $c=3{,}00\times10^8\ \mathrm{m\cdot s^{-1}}$ et $\lambda_0=\frac c\nu$
* Visible : environ de 400 nm (violet) à 800 nm (rouge). En dessous : ultraviolet. Au-dessus : infrarouge.
= Une lumière monochromatique a une seule fréquence. Une lumière polychromatique en contient plusieurs.
# 2. Diffraction par une fente
* Demi-angle de la tache centrale : $\theta=\frac\lambda a$, avec $\theta$ en radians
* Largeur de la tache centrale à la distance $D$ : $\tan\theta\approx\theta=\frac L{2D}$, donc $L=\frac{2\lambda D}a$
Une fente verticale donne une figure horizontale. Un fil de diamètre $a$ donne la même figure qu’une fente de largeur $a$.
> $\lambda=633$ nm, $D=2{,}0$ m, $L=2{,}5$ cm : $a=\frac{2\lambda D}L=\frac{2\times633\times10^{-9}\times2{,}0}{2{,}5\times10^{-2}}\approx1{,}0\times10^{-4}$ m, soit 0,10 mm.
? Fente plus fine, tache plus large. Sur un graphe $L=f\left(\frac1a\right)$, la pente vaut $2\lambda D$.
! $\theta$ est le demi-angle et $L$ la largeur totale. C’est l’origine du facteur 2.
# 3. Indice de réfraction
* $n=\frac cv$, avec $n\geq1$ ; dans le milieu, $\lambda=\frac{\lambda_0}n$
! La fréquence, donc la couleur, ne change pas quand la lumière change de milieu.
# 4. Prisme et dispersion
* $\sin i=n\sin r$ ; $n\sin r'=\sin i'$ ; $A=r+r'$ ; $D=i+i'-A$
L’indice du verre dépend de la fréquence : le prisme dévie différemment chaque couleur. Le verre est un milieu dispersif. Le violet est plus dévié que le rouge.
> $A=60°$, $i=45°$, $n=1{,}5$ : $\sin r=\frac{\sin45°}{1{,}5}=0{,}471$, donc $r=28{,}1°$ ; $r'=31{,}9°$ ; $\sin i'=1{,}5\sin31{,}9°=0{,}793$, donc $i'=52{,}4°$ ; $D=37{,}4°$.
? Suis toujours l’ordre $i\to r\to r'\to i'\to D$ et mets la calculatrice en degrés.`,
pc5: r`# 1. Le noyau
= Un nucléide est l’ensemble des noyaux de même symbole $ {}^A_Z\mathrm X$ : $Z$ protons, $A$ nucléons, $N=A-Z$ neutrons. Des isotopes ont le même $Z$ et des $A$ différents.
Dans le diagramme $(N,Z)$, les noyaux stables forment la vallée de stabilité, proche de $N=Z$ pour les noyaux légers.
= La radioactivité est la désintégration naturelle et spontanée d’un noyau instable (noyau père) en un noyau fils, avec émission d’une particule et souvent d’un rayonnement $\gamma$.
# 2. Lois de Soddy et types de désintégration
* Conservation du nombre de charge $Z$ et du nombre de nucléons $A$.
* $\alpha$ : $ {}^A_Z\mathrm X\to{}^{A-4}_{Z-2}\mathrm Y+{}^4_2\mathrm{He}$, pour les noyaux lourds
* $\beta^-$ : $ {}^A_Z\mathrm X\to{}^A_{Z+1}\mathrm Y+{}^{\;\;0}_{-1}e$ ; un neutron devient un proton
* $\beta^+$ : $ {}^A_Z\mathrm X\to{}^A_{Z-1}\mathrm Y+{}^0_1e$ ; un proton devient un neutron
* $\gamma$ : $ {}^A_Z\mathrm Y^*\to{}^A_Z\mathrm Y+\gamma$ ; le noyau excité perd de l’énergie
> $ {}^{14}_{\;6}\mathrm C\to{}^{14}_{\;7}\mathrm N+{}^{\;\;0}_{-1}e$ : désintégration $\beta^-$.
# 3. Loi de décroissance
* $N(t)=N_0e^{-\lambda t}$, avec $\lambda$ en $\mathrm{s^{-1}}$ ; constante de temps $\tau=\frac1\lambda$
* Demi-vie : durée au bout de laquelle la moitié des noyaux s’est désintégrée, $t_{1/2}=\frac{\ln2}\lambda=\tau\ln2$
* Activité : $a(t)=-\frac{dN}{dt}=\lambda N(t)=a_0e^{-\lambda t}$, en becquerels (1 Bq = 1 désintégration par seconde)
* Nombre de noyaux : $N=\frac mM N_A$
? Après $n$ demi-vies, il reste $\frac{N_0}{2^n}$ noyaux. Vérifie ainsi l’ordre de grandeur.
# 4. Datation
* $t=\frac1\lambda\ln\frac{a_0}{a(t)}=\frac{t_{1/2}}{\ln2}\ln\frac{a_0}{a(t)}$
> Bois ancien : $a=0{,}25\,a_0$ et $t_{1/2}=5730$ ans. $t=\frac{5730}{\ln2}\ln4=2\times5730=11\,460$ ans.
Si le noyau fils est stable et absent au départ, $N_{\text{fils}}=N_0-N$, donc $t=\frac1\lambda\ln\left(1+\frac{N_{\text{fils}}}N\right)$.
! Le nombre de noyaux désintégrés est $N_0-N$, pas $N$. Lis bien « restants » ou « désintégrés ».
! $\lambda$ et $t$ doivent avoir des unités compatibles. Pour une activité en Bq, $\lambda$ est en $\mathrm{s^{-1}}$.`,
pc6: r`# 1. Masse et énergie
* Relation d’Einstein : $E=m\,c^2$
* $1\ \mathrm u=1{,}66\times10^{-27}$ kg $=931{,}5\ \mathrm{MeV}/c^2$ ; $1\ \mathrm{MeV}=1{,}6\times10^{-13}$ J
# 2. Défaut de masse et énergie de liaison
= Le défaut de masse est la différence entre la masse des nucléons séparés et la masse du noyau : $\Delta m=Zm_p+(A-Z)m_n-m(X)$. Il est toujours positif.
= L’énergie de liaison $E_\ell=\Delta m\,c^2$ est l’énergie à fournir au noyau au repos pour séparer ses nucléons.
* Énergie de liaison par nucléon : $\xi=\frac{E_\ell}A$, en MeV par nucléon. Plus elle est grande, plus le noyau est stable.
> $ {}^4_2\mathrm{He}$ : $m=4{,}0015$ u, $m_p=1{,}0073$ u, $m_n=1{,}0087$ u. $\Delta m=2\times1{,}0073+2\times1{,}0087-4{,}0015=0{,}0305$ u. $E_\ell=0{,}0305\times931{,}5\approx28{,}4$ MeV, soit $7{,}1$ MeV par nucléon.
! Pour comparer deux noyaux, compare $\frac{E_\ell}A$, jamais $E_\ell$ seule.
# 3. Courbe d’Aston
Elle représente $-\frac{E_\ell}A$ en fonction de $A$. Les noyaux les plus stables sont au creux, vers $A\approx50$ à $75$.
= Fission : un noyau lourd, frappé par un neutron, se casse en deux noyaux plus légers. Fusion : deux noyaux légers s’unissent en un noyau plus lourd ; il faut une très haute température.
Les deux réactions libèrent de l’énergie, car les produits sont plus stables.
# 4. Bilan d’énergie d’une réaction
* $\Delta E=[m(\text{produits})-m(\text{réactifs})]\,c^2$
* Avec les énergies de liaison : $\Delta E=\sum E_\ell(\text{réactifs})-\sum E_\ell(\text{produits})$
* $\Delta E<0$ : la réaction libère $|\Delta E|$.
! L’ordre s’inverse entre les deux formules : produits moins réactifs pour les masses, réactifs moins produits pour les énergies de liaison.
> $ {}^2_1\mathrm H+{}^3_1\mathrm H\to{}^4_2\mathrm{He}+{}^1_0n$, avec $E_\ell$ égales à 2,2, 8,5 et 28,3 MeV : $\Delta E=(2{,}2+8{,}5)-28{,}3=-17{,}6$ MeV.
Pour une masse $m$ d’échantillon : $E_{\text{totale}}=N\,|\Delta E|$, avec $N=\frac mM N_A$.
? Garde les masses avec toutes leurs décimales : le résultat vient d’une toute petite différence.`,
pc9: r`# 1. Le condensateur
= Un condensateur est formé de deux armatures conductrices séparées par un isolant (diélectrique). Il stocke des charges opposées $q_A=-q_B$.
* $q=C\,u_C$, avec $C$ en farads (F) ; en convention récepteur, $i=\frac{dq}{dt}=C\frac{du_C}{dt}$
* Courant constant : $q=I\,t$, donc $u_C=\frac IC\,t$
* En parallèle : $C=C_1+C_2$ (capacité plus grande). En série : $\frac1C=\frac1{C_1}+\frac1{C_2}$ (capacité plus petite).
# 2. Charge
Loi d’additivité : $u_R+u_C=E$, avec $u_R=Ri=RC\frac{du_C}{dt}$.
* Équation différentielle : $RC\frac{du_C}{dt}+u_C=E$
* Solution avec $u_C(0)=0$ : $u_C=E\left(1-e^{-t/\tau}\right)$, avec $\tau=RC$ ; $i=\frac ERe^{-t/\tau}$
Pour trouver la solution, pose $u_C=Ae^{-\alpha t}+B$ et remplace : $Ae^{-\alpha t}(1-RC\alpha)+B-E=0$ pour tout $t$. Donc $\alpha=\frac1{RC}$ et $B=E$. Puis $u_C(0)=0$ donne $A=-E$.
# 3. Décharge
* $RC\frac{du_C}{dt}+u_C=0$ ; $u_C=Ee^{-t/\tau}$ ; $i=-\frac ERe^{-t/\tau}$
Le signe moins veut dire que le courant réel circule en sens inverse de la charge.
# 4. Constante de temps
* Dimension : $[RC]=\frac{[U]}{[I]}\times\frac{[I][T]}{[U]}=[T]$, donc $\tau$ est en secondes.
Trois façons de lire $\tau$ : à $u_C=0{,}63E$ en charge ; à $u_C=0{,}37E$ en décharge ; ou avec la tangente à l’origine, qui coupe l’asymptote à $t=\tau$. Le régime permanent est atteint après environ $5\tau$.
> $R=10\ \mathrm{k\Omega}$, $C=10\ \mathrm{\mu F}$ : $\tau=10^4\times10^{-5}=0{,}10$ s. La charge dure environ 0,5 s.
# 5. Énergie
* $E_e=\frac12Cu_C^2=\frac{q^2}{2C}$, en joules
> $C=10\ \mathrm{\mu F}$ et $u_C=6{,}0$ V : $E_e=\frac12\times10^{-5}\times36=1{,}8\times10^{-4}$ J.
! $u_C$ est continue : elle garde sa valeur à la fermeture. $i$ peut sauter.
? Pour $i(0)$, écris la loi des tensions à $t=0$ avec la valeur connue de $u_C(0)$. Pas besoin de dériver.
? L’oscilloscope ne lit que des tensions. Pour voir $i$, on affiche $u_R=Ri$.`,
pc10: r`# 1. La bobine
= Une bobine est un enroulement de fil conducteur, caractérisé par son inductance $L$ en henrys (H) et sa résistance interne $r$.
* Convention récepteur : $u_L=r\,i+L\frac{di}{dt}$
* En régime permanent, $\frac{di}{dt}=0$ : la bobine se comporte comme une résistance $r$.
La bobine retarde l’établissement et l’annulation du courant.
# 2. Établissement du courant
Loi d’additivité : $u_R+u_L=E$. On pose $R_t=R+r$.
* Équation différentielle : $\frac L{R_t}\frac{di}{dt}+i=\frac E{R_t}$
* Solution avec $i(0)=0$ : $i=I_0\left(1-e^{-t/\tau}\right)$, avec $I_0=\frac E{R_t}$ et $\tau=\frac L{R_t}$
# 3. Rupture du courant
* $\frac L{R_t}\frac{di}{dt}+i=0$ ; $i=I_0e^{-t/\tau}$
Une diode en parallèle avec la bobine laisse passer le courant à l’ouverture : elle évite la surtension et l’étincelle.
# 4. Constante de temps
* $\left[\frac LR\right]=\frac{[U][T]}{[I]}\times\frac{[I]}{[U]}=[T]$
Lis $\tau$ comme pour le RC : 63 % de $I_0$ à l’établissement, 37 % à la rupture, ou la tangente à l’origine.
> $E=12$ V, $R=50\ \Omega$, $r=10\ \Omega$, $L=0{,}30$ H : $I_0=\frac{12}{60}=0{,}20$ A et $\tau=\frac{0{,}30}{60}=5{,}0$ ms.
# 5. Trouver $r$ et $L$
? En régime permanent : $r=\frac E{I_0}-R$. À $t=0$, $i=0$, donc $E=L\left(\frac{di}{dt}\right)_0$ : la pente à l’origine donne $L$.
# 6. Énergie
* $E_m=\frac12Li^2$
> $L=0{,}30$ H et $i=0{,}20$ A : $E_m=\frac12\times0{,}30\times0{,}040=6{,}0\times10^{-3}$ J.
! C’est $i$ qui est continue dans une bobine ; $u_L$ peut sauter. Pour le condensateur, c’est l’inverse.
! N’oublie pas $r$ dans $\tau$ et dans $I_0$.`,
pc11: r`# 1. Décharge dans une bobine
On décharge un condensateur dans une bobine $(L,r)$. Selon la résistance totale $R_t$ :
* $R_t$ faible : régime pseudo-périodique, l’amplitude diminue. $R_t$ grande : régime apériodique. Entre les deux : régime critique, retour à zéro le plus rapide sans oscillation.
* $R_t=0$ : régime périodique (circuit LC idéal).
# 2. Équation différentielle
Loi des tensions : $u_C+u_R+u_L=0$, avec $i=C\frac{du_C}{dt}$.
* Circuit RLC : $\frac{d^2u_C}{dt^2}+\frac{R_t}L\frac{du_C}{dt}+\frac1{LC}u_C=0$
* Circuit LC : $\frac{d^2u_C}{dt^2}+\frac1{LC}u_C=0$
# 3. Solution du circuit LC
* $u_C=U_m\cos\left(\frac{2\pi}{T_0}t+\varphi\right)$ ; $T_0=2\pi\sqrt{LC}$
* $i=C\frac{du_C}{dt}=-I_m\sin\left(\frac{2\pi}{T_0}t+\varphi\right)$, avec $I_m=\frac{2\pi}{T_0}CU_m$
On trouve $U_m$ et $\varphi$ avec les conditions initiales. Si $u_C(0)=E$ et $i(0)=0$, alors $U_m=E$ et $\varphi=0$.
> $L=0{,}10$ H, $C=1{,}0\ \mathrm{\mu F}$ : $T_0=2\pi\sqrt{10^{-7}}\approx2{,}0$ ms.
? Amortissement faible : la pseudo-période $T$ est presque égale à $T_0$.
# 4. Énergie
* $E_t=E_e+E_m=\frac12Cu_C^2+\frac12Li^2$
* Circuit LC : l’énergie totale est constante, $E_t=\frac12CU_m^2=\frac12LI_m^2$.
* Circuit RLC : $\frac{dE_t}{dt}=-R_t\,i^2\leq0$ ; l’énergie se dissipe par effet Joule.
Quand $|u_C|$ est maximale, $i=0$ et toute l’énergie est dans le condensateur. Quand $u_C=0$, elle est dans la bobine.
! Les énergies oscillent avec la période $\frac{T_0}2$, pas $T_0$.
# 5. Entretien
* Un générateur de tension $u_g=R_t\,i$ compense les pertes. L’équation redevient celle du circuit LC, avec la période $T_0$.
? Pour prouver la conservation, dérive $E_t$ : tu obtiens $i\left(u_C+L\frac{di}{dt}\right)$, et la parenthèse est nulle.`,
pc3: r`# 1. Oxydoréduction
= Un oxydant capte des électrons, un réducteur en cède. Un couple se note Ox/Réd.
Pour écrire une demi-équation en milieu acide : conserve l’élément, équilibre O avec $\mathrm{H_2O}$, H avec $\mathrm{H^+}$, puis la charge avec $e^-$.
> $\mathrm{MnO_4^-+8H^++5e^-\rightleftharpoons Mn^{2+}+4H_2O}$
> Eau oxygénée et iodure : $\mathrm{H_2O_2+2H^++2e^-\rightleftharpoons2H_2O}$ et $\mathrm{2I^-\rightleftharpoons I_2+2e^-}$. Bilan : $\mathrm{H_2O_2+2H^++2I^-\to2H_2O+I_2}$.
! Les électrons doivent disparaître du bilan. Multiplie chaque demi-équation avant d’additionner.
# 2. Rapide ou lente ?
= Une transformation est rapide si elle paraît instantanée à l’œil ou aux instruments. Elle est lente si on peut suivre son évolution, de quelques secondes à plusieurs heures.
Exemples : une précipitation est rapide ; l’oxydation des ions iodure par l’eau oxygénée est lente.
# 3. Facteurs cinétiques
= Un facteur cinétique est une grandeur qui modifie la vitesse d’évolution du système.
* La réaction est en général plus rapide quand la température augmente.
* Elle est plus rapide quand la concentration initiale des réactifs augmente.
Applications : le réfrigérateur ralentit les réactions qui abîment les aliments ; la trempe (refroidissement brusque ou dilution) bloque un mélange pour le doser.
! La température change la vitesse. Pour une réaction totale, elle ne change pas la quantité finale de produit.
? Pour comparer deux expériences, vérifie d’abord qu’une seule condition change. Conclus : « à même concentration, l’expérience la plus chaude est la plus rapide ».`,
pc4: r`# 1. Suivre une réaction
Méthodes : dosage après trempe, pression (gaz), conductimétrie (ions), pH, volume de gaz.
* Gaz parfait : $PV=nRT$, avec $P$ en Pa, $V$ en $\mathrm{m^3}$, $T$ en K et $R=8{,}314$ SI
* Si un gaz se forme à $V$ et $T$ constants : $n(\text{gaz})=\frac{(P-P_0)V}{RT}$
* Conductivité : $\sigma=\sum\lambda_i[X_i]$, avec $[X_i]$ en $\mathrm{mol\cdot m^{-3}}$
! $1\ \mathrm{mol\cdot L^{-1}}=10^3\ \mathrm{mol\cdot m^{-3}}$ et $T(\mathrm K)=\theta(°\mathrm C)+273$
# 2. Tableau d’avancement
Il relie chaque quantité à $x$. Le réactif limitant est celui qui donne le plus petit $x_{max}$.
> $\mathrm{Mg+2H_3O^+\to Mg^{2+}+H_2+2H_2O}$ avec 2,0 mmol de Mg et 6,0 mmol de $\mathrm{H_3O^+}$ : $x_{max}$ vaut 2,0 mmol (Mg) ou 3,0 mmol. Mg est limitant et $x_{max}=2{,}0$ mmol.
# 3. Vitesse volumique
* $v=\frac1V\frac{dx}{dt}$, avec $V$ le volume de la solution ; unité courante : $\mathrm{mol\cdot L^{-1}\cdot s^{-1}}$
Graphiquement, trace la tangente à $x(t)$ à la date voulue, calcule sa pente avec deux points éloignés, puis divise par $V$.
La vitesse diminue au cours du temps, car la concentration des réactifs diminue.
# 4. Temps de demi-réaction
= $t_{1/2}$ est la durée au bout de laquelle l’avancement atteint la moitié de sa valeur finale : $x(t_{1/2})=\frac{x_f}2$. Si la réaction est totale, $x_f=x_{max}$.
> $x_f=2{,}0$ mmol : place 1,0 mmol sur l’axe vertical, rejoins la courbe, puis lis le temps.
! $t_{1/2}$ n’est pas la moitié de la durée totale de la réaction.
? Courbe d’une autre grandeur ($P$, $\sigma$, $[X]$) ? Exprime $x$ avec cette grandeur, puis dérive : les constantes disparaissent.
? Le volume $V$ de la vitesse est celui du mélange réactionnel, pas celui du gaz.`,
pc7: r`# 1. Acides et bases
= Un acide de Brønsted cède un proton $\mathrm{H^+}$, une base en capte un. Couple : $\mathrm{AH/A^-}$, avec $\mathrm{AH\rightleftharpoons A^-+H^+}$.
Couples de l’eau : $\mathrm{H_3O^+/H_2O}$ et $\mathrm{H_2O/HO^-}$. L’eau est un ampholyte : acide et base à la fois.
* $\mathrm{pH}=-\log[\mathrm{H_3O^+}]$ ; $[\mathrm{H_3O^+}]=10^{-\mathrm{pH}}\ \mathrm{mol\cdot L^{-1}}$
# 2. Taux d’avancement final
* $\tau=\frac{x_f}{x_{max}}$ ; $\tau=1$ : réaction totale ; $\tau<1$ : réaction limitée
Pour un acide de concentration $C$ dans l’eau, $\mathrm{AH+H_2O\rightleftharpoons A^-+H_3O^+}$ :
* $x_f=[\mathrm{H_3O^+}]_fV$ et $x_{max}=CV$, donc $\tau=\frac{10^{-\mathrm{pH}}}C$
> Acide éthanoïque, $C=1{,}0\times10^{-2}\ \mathrm{mol\cdot L^{-1}}$, pH $=3{,}4$ : $[\mathrm{H_3O^+}]=4{,}0\times10^{-4}\ \mathrm{mol\cdot L^{-1}}$ et $\tau=4{,}0\times10^{-2}$, soit 4 %. La réaction est limitée.
# 3. Équilibre dynamique
La réaction se fait dans les deux sens. À l’équilibre, les quantités ne changent plus, mais les deux réactions continuent à la même vitesse.
! À l’équilibre, réactifs et produits sont tous présents. Écris la double flèche $\rightleftharpoons$.
? pH et concentration connus ? Compare $10^{-\mathrm{pH}}$ avec $C$. Égaux : acide totalement dissocié. Plus petit : dissociation limitée.
? Le pH est donné au dixième : arrondis $[\mathrm{H_3O^+}]$ à deux chiffres significatifs, pas plus.`,
pc8: r`# 1. Quotient de réaction
Pour $a\mathrm A+b\mathrm B\rightleftharpoons c\mathrm C+d\mathrm D$ en solution :
* $Q_r=\frac{[\mathrm C]^c[\mathrm D]^d}{[\mathrm A]^a[\mathrm B]^b}$, sans unité, avec les concentrations en $\mathrm{mol\cdot L^{-1}}$
! L’eau (solvant) et les solides n’apparaissent pas dans $Q_r$ : on les remplace par 1.
> $\mathrm{Cu^{2+}+Zn\rightleftharpoons Cu+Zn^{2+}}$ : $Q_r=\frac{[\mathrm{Zn^{2+}}]}{[\mathrm{Cu^{2+}}]}$
# 2. Constante d’équilibre
* À l’équilibre, $Q_{r,\text{éq}}=K$. $K$ ne dépend que de la température, pas des quantités initiales.
Pour un acide $\mathrm{AH}$ de concentration $C$ dans l’eau :
* $K=\frac{[\mathrm{A^-}][\mathrm{H_3O^+}]}{[\mathrm{AH}]}=\frac{C\tau^2}{1-\tau}$
> $C=1{,}0\times10^{-2}\ \mathrm{mol\cdot L^{-1}}$ et $\tau=0{,}040$ : $K=\frac{10^{-2}\times0{,}0016}{0{,}96}\approx1{,}7\times10^{-5}$.
# 3. Ce qui change $\tau$
* $\tau$ dépend de $K$ et de l’état initial. Pour un acide faible, plus la solution est diluée, plus $\tau$ est grand.
! Diluer change $\tau$ mais ne change pas $K$.
# 4. Mesure par conductimétrie
Pour l’acide $\mathrm{AH}$, en négligeant $\mathrm{HO^-}$ : $[\mathrm{H_3O^+}]=[\mathrm{A^-}]$, donc
* $\sigma=(\lambda_{\mathrm{H_3O^+}}+\lambda_{\mathrm{A^-}})\,[\mathrm{H_3O^+}]$ et $[\mathrm{H_3O^+}]=\frac{\sigma}{\lambda_{\mathrm{H_3O^+}}+\lambda_{\mathrm{A^-}}}$
> $\sigma=1{,}6\times10^{-2}\ \mathrm{S\cdot m^{-1}}$ et $\sum\lambda=39{,}1\times10^{-3}\ \mathrm{S\cdot m^2\cdot mol^{-1}}$ : $[\mathrm{H_3O^+}]=0{,}41\ \mathrm{mol\cdot m^{-3}}=4{,}1\times10^{-4}\ \mathrm{mol\cdot L^{-1}}$.
? Méthode sûre : tableau d’avancement, concentrations à l’équilibre en fonction de $x_f$, puis $K$.`,
svt0: r`# 1. Deux voies pour libérer l’énergie
= Respiration cellulaire : réactions en présence de dioxygène, terminées dans la mitochondrie, qui dégradent complètement le glucose et produisent beaucoup d’ATP.
= Fermentation : réactions sans dioxygène, dans le hyaloplasme, qui dégradent incomplètement le glucose et produisent peu d’ATP.
* Respiration : $\mathrm{C_6H_{12}O_6+6O_2+6H_2O}$ $\to\mathrm{6CO_2+12H_2O}$ + énergie
* Fermentation lactique : $\mathrm{C_6H_{12}O_6\to2\,CH_3CHOHCOOH}$ + énergie
* Fermentation alcoolique : $\mathrm{C_6H_{12}O_6\to2\,C_2H_5OH+2CO_2}$ + énergie
# 2. La glycolyse
Elle se fait dans le hyaloplasme, sans dioxygène. Elle est commune aux deux voies.
* 1 glucose → 2 acides pyruviques + 2 ATP (bilan net) + 2 NADH,H⁺
# 3. La mitochondrie
Elle a une membrane externe, un espace intermembranaire, une membrane interne repliée en crêtes et une matrice. La membrane interne porte la chaîne respiratoire et les sphères pédonculées (ATP synthase). La matrice contient les déshydrogénases et les décarboxylases.
# 4. Dans la matrice
L’acide pyruvique entre dans la mitochondrie et devient de l’acétyl-CoA, avec libération de CO₂ et formation de NADH,H⁺. L’acétyl-CoA entre dans le cycle de Krebs.
* Pour un acétyl-CoA, un tour de cycle : 3 NADH,H⁺ + 1 FADH₂ + 1 ATP (ou GTP) + 2 CO₂
# 5. Chaîne respiratoire et phosphorylation oxydative
NADH,H⁺ et FADH₂ cèdent leurs électrons à la chaîne respiratoire. Le dioxygène est l’accepteur final et forme de l’eau. Le transfert des électrons pompe des H⁺ vers l’espace intermembranaire. Ce gradient de H⁺ revient par les sphères pédonculées, qui produisent l’ATP : ADP + Pi → ATP.
* Compte scolaire : 1 NADH,H⁺ donne 3 ATP et 1 FADH₂ donne 2 ATP.
# 6. Bilan et rendement
> Un glucose : 4 ATP directs, 10 NADH,H⁺ (30 ATP) et 2 FADH₂ (4 ATP), soit 38 ATP. On trouve 36 quand les NADH,H⁺ de la glycolyse passent leurs électrons au FAD.
> Rendement, avec 30,5 kJ par ATP et 2860 kJ par glucose : respiration $\frac{38\times30{,}5}{2860}\approx40{,}5\,\%$ ; fermentation $\frac{2\times30{,}5}{2860}\approx2{,}1\,\%$.
! Le rendement dépend des valeurs du document. Prends celles de l’énoncé.
? Dans un document avec un inhibiteur, suis la chaîne : étape bloquée, électrons, gradient de H⁺, ATP. Écris chaque conséquence.
? Consommation de O₂ : respiration. Éthanol et CO₂ sans O₂ : fermentation alcoolique. Acide lactique seul : fermentation lactique.`,
svt1: r`# 1. Réponse du muscle
= Secousse musculaire : réponse à une seule excitation efficace. Trois phases : latence, contraction, relâchement.
= Rhéobase : intensité minimale qui déclenche une contraction.
* Recrutement : l’amplitude augmente avec l’intensité, car plus de fibres se contractent, jusqu’à un maximum.
* Tétanos imparfait : chaque excitation arrive pendant le relâchement précédent, le tracé oscille. Tétanos parfait : elle arrive pendant la contraction, le tracé est un plateau lisse.
* Fatigue : après de nombreuses excitations, l’amplitude baisse et le relâchement s’allonge.
# 2. Chaleur dégagée
* Chaleur initiale, pendant la secousse : contraction et relâchement ; elle existe même sans O₂ et vient de voies anaérobies.
* Chaleur retardée, après la secousse : plus lente, elle n’apparaît qu’en présence de O₂ et vient de la respiration.
# 3. Structure
Muscle → faisceaux → fibres (cellules à plusieurs noyaux) → myofibrilles → myofilaments d’actine et de myosine.
= Sarcomère : zone entre deux stries Z, unité structurale et fonctionnelle de la myofibrille.
La bande sombre A contient la myosine et de l’actine sur ses bords. La bande claire I ne contient que de l’actine. La zone H, au centre de A, ne contient que de la myosine.
* Pendant la contraction : le sarcomère, la bande I et la zone H raccourcissent ; la bande A garde sa longueur. Les filaments glissent, ils ne raccourcissent pas.
# 4. Mécanisme
L’excitation libère les Ca²⁺ du réticulum sarcoplasmique. Ils se fixent sur la troponine, la tropomyosine se déplace et libère les sites de l’actine.
Ensuite, en présence d’ATP : l’ATP se fixe sur la tête de myosine ; son hydrolyse redresse la tête ; la tête se fixe à l’actine (complexe actomyosine) ; elle pivote et tire l’actine ; un nouvel ATP la détache.
À l’arrêt de l’excitation, les Ca²⁺ retournent dans le réticulum par transport actif, avec de l’ATP : le muscle se relâche.
> Sarcomère au repos : 2,2 µm, dont 1,6 µm de bande A. Contracté : 1,8 µm, avec la bande A toujours à 1,6 µm. La partie claire passe donc de 0,6 à 0,2 µm : les filaments ont glissé.
! L’ATP sert aussi au détachement et au relâchement. Sans ATP, le muscle reste rigide.
# 5. Régénérer l’ATP
* Voie rapide : phosphocréatine + ADP → créatine + ATP ; et 2 ADP → ATP + AMP
* Voie moyenne : fermentation lactique, quelques dizaines de secondes à quelques minutes
* Voie lente : respiration, effort long
? Sport dans l’énoncé ? Relie la durée de l’effort à la voie : sprint très court, phosphocréatine ; environ une minute, lactique ; endurance, respiration.
? Pour analyser un tracé, dis ce qui change, chiffre-le, puis explique.`,
svt2: r`# 1. Où est l’information génétique ?
Chez les eucaryotes, elle est dans le noyau. Les expériences de Griffith montrent un « principe transformant » : des bactéries S tuées transforment des bactéries R vivantes en S. Avery montre que ce principe est l’ADN : seule la DNase empêche la transformation. Hershey et Chase le confirment avec un virus : l’ADN entre dans la bactérie, pas les protéines.
# 2. Chromosomes et cycle cellulaire
= Chromatine : ADN enroulé autour de protéines (histones), forme de l’interphase. Chromosome : forme condensée, visible pendant la mitose.
Cycle cellulaire = interphase (G1, S, G2) puis mitose.
* Prophase : les chromosomes à deux chromatides se condensent, l’enveloppe nucléaire disparaît.
* Métaphase : ils s’alignent sur la plaque équatoriale.
* Anaphase : les deux chromatides de chaque chromosome se séparent et migrent vers les pôles.
* Télophase : deux noyaux se forment, puis le cytoplasme se partage.
* Une cellule à $2n$ donne deux cellules filles à $2n$, avec la même information génétique.
# 3. Structure de l’ADN
= Un nucléotide d’ADN = acide phosphorique + désoxyribose + base azotée (A, T, C ou G).
L’ADN est une double hélice de deux brins antiparallèles et complémentaires.
* A avec T (2 liaisons hydrogène), C avec G (3 liaisons). Donc $A=T$, $C=G$ et $\frac{A+G}{T+C}=1$.
> Un ADN contient 30 % de A. Il a donc 30 % de T, et il reste 40 % : 20 % de C et 20 % de G.
# 4. Réplication
Elle a lieu en phase S. Les brins s’écartent, chacun sert de modèle, et l’ADN polymérase ajoute les nucléotides complémentaires dans le sens 5’ → 3’.
* Elle est semi-conservative : chaque molécule fille garde un brin ancien (Meselson et Stahl).
> Bactéries marquées ¹⁵N placées sur ¹⁴N : après une division, 100 % d’ADN hybride ; après deux, 50 % hybride et 50 % léger.
# 5. Quantité d’ADN
Elle vaut $Q$ en G1, passe de $Q$ à $2Q$ pendant S, reste à $2Q$ en G2 et jusqu’à la métaphase, puis revient à $Q$ dans chaque cellule fille.
! Le nombre de chromosomes ne double pas en phase S : chaque chromosome passe d’une à deux chromatides.
? Courbe de quantité d’ADN : la montée progressive est la phase S, la chute brutale est la mitose.`,
svt3: r`# 1. Gène, allèle, mutation
= Caractère héréditaire : caractéristique qui se transmet de génération en génération. Gène : portion d’ADN responsable d’un caractère. Allèle : une des versions d’un gène.
= Mutation : modification rare et héréditaire de la séquence de l’ADN, spontanée ou provoquée : substitution, délétion ou addition.
* Relation à retenir : gène → protéine → caractère. Changer le gène peut changer la protéine, donc le caractère.
# 2. Transcription
Dans le noyau, l’ARN polymérase ouvre l’ADN et assemble un ARNm complémentaire du brin transcrit.
* L’ARN a un seul brin, du ribose et de l’uracile U à la place de T.
> Brin transcrit : TAC CGA TTT ATC. ARNm : AUG GCU AAA UAG.
# 3. Code génétique
= Un codon est un groupe de trois nucléotides de l’ARNm. Il y a 64 codons : 61 pour les 20 acides aminés et 3 codons stop (UAA, UAG, UGA).
* AUG est le codon d’initiation (méthionine). Le code est redondant : plusieurs codons donnent le même acide aminé. Il est presque universel.
# 4. Traduction
Elle se fait dans le cytoplasme, avec l’ARNm, les ribosomes, les ARNt (anticodon d’un côté, acide aminé de l’autre), des enzymes et de l’ATP.
* Initiation : la petite sous-unité se fixe sur AUG, l’ARNt de la méthionine arrive, puis la grande sous-unité.
* Élongation : le ribosome avance codon par codon et les acides aminés se lient par des liaisons peptidiques.
* Terminaison : au codon stop, la chaîne se libère et le ribosome se dissocie.
> ARNm : AUG GCU AAA UAG → Met – Ala – Lys, puis stop.
# 5. Effet d’une mutation
* Substitution : silencieuse, ou un acide aminé change, ou un codon stop apparaît.
* Délétion ou addition d’un nucléotide : le cadre de lecture est décalé après ce point.
> Drépanocytose : GAG devient GUG sur l’ARNm, donc Glu devient Val dans la globine β. L’hémoglobine S forme des fibres et déforme les hématies.
! Le tableau du code se lit avec l’ARNm. Si l’on te donne le brin non transcrit, l’ARNm a la même séquence avec U à la place de T.
? Réponse type : 1. ARNm des deux allèles ; 2. acides aminés ; 3. la différence, avec sa position ; 4. la mutation ; 5. l’effet sur la protéine, puis sur le caractère.`,
};
const kinds = { "#": "title", "=": "def", "*": "rule", ">": "example", "?": "tip", "!": "trap" };
export const cours = Object.fromEntries(Object.entries(text).map(([id, t]) => [id, t.split("\n").map((l) => (kinds[l[0]] && l[1] === " " ? { kind: kinds[l[0]], text: l.slice(2) } : { kind: "text", text: l }))]));
