import { partsOf } from "./chapters.mjs";
// Where a class should be in 2026–27, and what mastering each lesson means.
// PC: Adrar Physic, "Planification annuelle 2Bac PC 2026/2027" (Prof Sebbar).
// Maths: fayssalmaths 2bac Sciences Ex. progression 2025–26, moved on 52 weeks.
// SVT: no dated calendar found, so it follows programme order only.
// Teachers differ: the student can override the calendar with p.classAt.
// The checklists are ours, written for revision; they are not an official referential.
export const sources = {
  pc: "Adrar Physic 2026–27 calendar",
  math: "Fayssal Maths 2025–26 progression, shifted one year",
  svt: "programme order (no dated calendar)",
};
export const YEAR_END = "2027-08-31";
// [lesson index, Monday of the week it starts]
export const calendar = {
  math: [
    [0, "2026-09-14"], [1, "2026-09-21"], [2, "2026-10-05"], [3, "2026-10-12"],
    [4, "2026-11-02"], [5, "2026-11-16"], [6, "2026-11-30"], [7, "2026-12-14"],
    [8, "2026-12-28"], [10, "2027-02-01"], [9, "2027-02-08"], [12, "2027-02-22"],
    [11, "2027-03-01"], [13, "2027-03-22"], [14, "2027-04-05"], [15, "2027-04-12"],
    [16, "2027-04-19"],
  ],
  pc: [
    [0, "2026-09-07"], [1, "2026-09-14"], [2, "2026-09-21"], [3, "2026-09-28"],
    [4, "2026-10-05"], [5, "2026-10-26"], [6, "2026-11-02"], [7, "2026-11-09"],
    [8, "2026-11-23"], [13, "2026-11-30"], [14, "2026-12-14"], [9, "2026-12-21"],
    // The printed calendar repeats "Dipôle RC" here; its SVT twin shows this block is RL.
    [10, "2026-12-28"], [11, "2027-01-11"], [12, "2027-01-18"], [20, "2027-02-08"],
    [21, "2027-02-08"], [15, "2027-02-15"], [16, "2027-03-01"], [17, "2027-03-01"],
    [18, "2027-03-08"], [19, "2027-03-08"], [22, "2027-03-15"], [23, "2027-03-15"],
    [26, "2027-03-29"], [30, "2027-04-12"], [31, "2027-04-12"], [24, "2027-04-19"],
    [25, "2027-04-19"], [27, "2027-04-26"], [28, "2027-05-03"], [29, "2027-05-17"],
  ],
};
const t = (s) => s.split("|");
export const targets = {
  math: [
    "Lever une forme indéterminée (factoriser, conjugué)|Utiliser les limites usuelles de sin, tan et des racines|Interpréter une limite : asymptote ou branche parabolique",
    "Justifier la continuité en un point et sur un intervalle|Appliquer le théorème des valeurs intermédiaires pour prouver qu’une solution existe|Encadrer cette solution par dichotomie",
    "Montrer qu’une fonction admet une réciproque|Calculer $f^{-1}(x)$ et $(f^{-1})'(y_0)$|Simplifier des expressions avec des racines n-ièmes",
    "Étudier la dérivabilité à droite et à gauche et l’interpréter|Écrire l’équation d’une tangente|Dériver une composée",
    "Dresser un tableau de variations complet|Étudier asymptotes, concavité et points d’inflexion|Tracer la courbe avec ses éléments remarquables",
    "Démontrer par récurrence qu’une suite est majorée ou minorée|Étudier sa monotonie et conclure à la convergence|Calculer la limite avec $\\ell=f(\\ell)$ ou une suite géométrique auxiliaire",
    "Reconnaître les formes $u'u^n$, $\\frac{u'}{\\sqrt u}$, $\\frac{u'}{u^2}$|Trouver la primitive vérifiant une condition|Vérifier en dérivant",
    "Résoudre équations et inéquations avec $\\ln$ (ne pas oublier le domaine)|Utiliser $\\lim\\limits_{x\\to+\\infty}\\frac{\\ln x}{x}$ et $\\lim\\limits_{x\\to0^+}x\\ln x$|Étudier une fonction contenant $\\ln$",
    "Calculer avec la forme a + ib, conjugué et module|Résoudre une équation du second degré dans ℂ|Représenter un point par son affixe",
    "Résoudre équations et inéquations avec $e^x$|Utiliser les limites usuelles ($\\frac{e^x}{x}$, $x\\,e^x$)|Étudier une fonction exponentielle et ses asymptotes",
    "Passer à la forme trigonométrique et exponentielle|Interpréter (c − a)/(b − a) : alignement, triangle|Écrire translation, homothétie et rotation en complexes",
    "Calculer une intégrale par primitive|Appliquer l’intégration par parties|Calculer une aire en unités d’aire",
    "Résoudre $y'=ay+b$ avec condition initiale|Résoudre $y''+ay'+by=0$ selon le discriminant|Vérifier la solution obtenue",
    "Calculer un produit scalaire et une distance point–plan|Écrire les équations d’un plan et d’une sphère|Étudier la position d’un plan et d’une sphère",
    "Calculer un produit vectoriel|En déduire l’équation d’un plan (ABC) et une aire de triangle|Calculer la distance d’un point à une droite",
    "Choisir entre arrangements, combinaisons et p-listes|Distinguer tirage simultané, successif avec ou sans remise|Compter par le complémentaire (« au moins un »)",
    "Calculer une probabilité conditionnelle avec un arbre|Donner la loi d’une variable aléatoire, E(X) et V(X)|Reconnaître et utiliser la loi binomiale",
  ].map(t),
  pc: [
    "Distinguer onde transversale et longitudinale|Calculer célérité et retard : $\\tau=\\frac{d}{v}$|Écrire $y_M(t)=y_S(t-\\tau)$",
    "Utiliser $\\lambda=v\\,T$|Lire période et longueur d’onde sur les deux types de graphes|Dire si deux points sont en phase ou en opposition",
    "Utiliser $\\theta=\\frac{\\lambda}{a}$ et exploiter la figure de diffraction|Relier indice, célérité et longueur d’onde|Expliquer la dispersion par un prisme",
    "Écrire les demi-équations et le bilan d’oxydoréduction|Citer les facteurs cinétiques|Expliquer la trempe et la catalyse",
    "Dresser le tableau d’avancement|Calculer la vitesse $v=\\frac1V\\,\\frac{dx}{dt}$ par la tangente|Déterminer le temps de demi-réaction",
    "Écrire les équations $\\alpha$, $\\beta^-$, $\\beta^+$ et $\\gamma$|Utiliser $N=N_0\\,e^{-\\lambda t}$ et $t_{1/2}=\\frac{\\ln 2}{\\lambda}$|Dater un échantillon à partir de l’activité",
    "Calculer défaut de masse et énergie de liaison par nucléon|Lire la courbe d’Aston|Calculer l’énergie libérée par fission ou fusion",
    "Calculer le taux d’avancement final τ|Relier $pH$ et $[H_3O^+]$|Décrire l’état d’équilibre dynamique",
    "Écrire Qr et la constante d’équilibre K|Calculer Qr à partir d’un pH ou d’une conductivité|Dire comment τ dépend de K et de la dilution",
    "Établir l’équation différentielle de $u_C$ (charge et décharge)|Lire $\\tau=RC$ (63 % ou tangente) et vérifier son unité|Calculer $i=\\frac{dq}{dt}$ et $E=\\frac12 C\\,u_C^2$",
    "Utiliser $u_L=L\\frac{di}{dt}+r\\,i$|Établir l’équation différentielle de $i$ et lire $\\tau=\\frac{L}{R}$|Calculer $E=\\frac12 L\\,i^2$",
    "Établir l’équation différentielle et la période $T_0=2\\pi\\sqrt{LC}$|Décrire les trois régimes|Suivre les échanges d’énergie et le rôle de l’entretien",
    "Décrire $u(t)=A\\,[1+m\\cos(2\\pi ft)]\\cos(2\\pi Ft)$|Calculer m et vérifier les conditions d’une bonne modulation|Expliquer détection d’enveloppe et filtrage",
    "Identifier couples acide–base et écrire la réaction|Utiliser $pH=pK_a+\\log\\frac{[A^-]}{[AH]}$|Lire un diagramme de prédominance",
    "Écrire la réaction de dosage (totale, rapide)|Repérer l’équivalence par la méthode des tangentes|Calculer la concentration inconnue et choisir l’indicateur",
    "Choisir le système et le référentiel, faire le bilan des forces|Appliquer $\\sum\\vec F=m\\,\\vec a_G$ et projeter|Utiliser le repère de Freinet en mouvement circulaire",
    "Établir $a=g$ et les équations horaires|Utiliser les conditions initiales|Calculer durée de chute et vitesse d’impact",
    "Établir l’équation différentielle avec frottement et poussée|Trouver vitesse limite et temps caractéristique|Appliquer la méthode d’Euler",
    "Établir x(t) et y(t)|Écrire l’équation de la trajectoire|Calculer portée et flèche",
    "Appliquer $\\vec F=q\\,\\vec v\\wedge\\vec B$ et trouver son sens|Montrer que le mouvement est circulaire uniforme|Calculer le rayon $R=\\frac{m\\,v}{\\lvert q\\rvert\\,B}$ et la déviation",
    "Comparer Qr,i et K pour prévoir le sens|Identifier les couples mis en jeu|Vérifier le critère sur un exemple chiffré",
    "Représenter la pile, polarités et sens des porteurs|Écrire les réactions aux électrodes|Relier $Q=I\\,\\Delta t$ à l’avancement avec la constante de Faraday",
    "Utiliser les trois lois de Kepler|Établir v et T d’une orbite circulaire|Expliquer le satellite géostationnaire",
    "Calculer le moment d’une force|Appliquer $\\sum M_\\Delta=J_\\Delta\\,\\ddot\\theta$|Traiter un système poulie–masse",
    "Établir l’équation différentielle du pendule élastique|Trouver $T_0=2\\pi\\sqrt{\\frac{m}{K}}$ et les constantes de la solution|Distinguer les régimes d’amortissement",
    "Établir l’équation différentielle (petites oscillations)|Retrouver chaque période propre|Exploiter θ(t) et les conditions initiales",
    "Prévoir le sens d’une électrolyse|Écrire les réactions à l’anode et à la cathode|Calculer masse ou volume formé avec $Q=I\\,\\Delta t$",
    "Calculer travail de la force de rappel et $E_{pe}=\\frac12 K\\,x^2$|Utiliser la conservation de l’énergie mécanique|Exploiter les diagrammes d’énergie",
    "Calculer Ep de pesanteur et de torsion|Choisir l’état de référence|En déduire une vitesse par conservation de l’énergie",
    "Expliquer pourquoi la mécanique de Newton échoue à l’échelle atomique|Utiliser $\\Delta E=h\\,\\nu$|Lire un diagramme de niveaux d’énergie",
    "Écrire estérification et hydrolyse et nommer les espèces|Calculer le rendement à l’équilibre|Citer l’effet de la classe de l’alcool",
    "Augmenter le rendement : excès d’un réactif ou élimination d’un produit|Utiliser un anhydride d’acide|Comparer avec la saponification",
  ].map(t),
  svt: [
    "Comparer les bilans d’ATP de la respiration et de la fermentation|Situer glycolyse, cycle de Krebs et chaîne respiratoire|Schématiser la mitochondrie et l’ATP synthase",
    "Légender un sarcomère et un myofilament|Ordonner les étapes du cycle actine–myosine et le rôle de $Ca^{2+}$|Citer les voies de régénération de l’ATP",
    "Schématiser les phases de la mitose|Expliquer la réplication semi-conservative|Exploiter une expérience (Meselson–Stahl, autoradiographie)",
    "Transcrire puis traduire une séquence avec le code génétique|Décrire initiation, élongation, terminaison|Relier une mutation au changement de protéine",
    "Schématiser la méiose avec $2n=4$|Expliquer brassages interchromosomique et intrachromosomique|Placer méiose et fécondation dans un cycle",
    "Écrire génotypes, phénotypes et échiquier de croisement|Reconnaître dominance, codominance, gène lié au sexe|Exploiter un arbre généalogique",
    "Distinguer gènes indépendants et liés à partir d’un test-cross|Calculer le pourcentage de recombinaison|Construire la carte factorielle",
    "Classer les déchets et leurs traitements|Comparer compostage, méthanisation, incinération, recyclage|Argumenter un choix avec un document",
    "Relier chaque polluant à sa source et à son effet|Expliquer effet de serre, pluies acides, eutrophisation|Proposer une solution justifiée par les documents",
    "Définir radioactivité, fission et demi-vie|Classer les déchets par activité et durée|Discuter le stockage et les risques",
    "Utiliser un indice biotique ou une mesure (DBO, DCO)|Interpréter des résultats de qualité d’eau ou d’air|Conclure à partir de normes",
    "Distinguer chaînes de subduction, d’obduction et de collision|Identifier les roches d’une ophiolite|Schématiser une coupe annotée",
    "Reconnaître plis, failles inverses, chevauchements et nappes|Relier la structure au type de contrainte|Reconstituer les étapes de formation d’une chaîne",
    "Utiliser le diagramme pression–température et les minéraux index|Distinguer métamorphisme HP-BT, de contact et général|Relier un trajet P–T à un contexte de plaques",
    "Décrire les conditions de fusion partielle|Distinguer migmatite, granite d’anatexie et granite intrusif|Expliquer l’auréole de métamorphisme",
  ].map(t),
};

export const finished = (l) => l.stage === 2 && l.ex;
const goals = (id) => targets[id.replace(/\d+$/, "")]?.[Number(id.match(/\d+$/)?.[0])] || [];
// targets still has one entry per part, so a chapter shows the goals of all its parts.
export const checklist = (l) => (!l?.id ? [] : partsOf(l.id).length ? partsOf(l.id).flatMap(([id]) => goals(id)) : goals(l.id));

// Where the class is for one subject, what is still open behind it, what to do next.
export function standing(p, s, d) {
  if (!["math", "pc", "svt"].includes(s?.id)) return null;
  const byId = new Map(s.lessons.map((l) => [l.id, l]));
  const schedule = calendar[s.id];
  const dated = schedule && d >= schedule[0][1] && d <= YEAR_END ? schedule : null;
  const order = (
    dated
      ? dated.map(([i, start]) => ({ l: byId.get(s.id + i), start }))
      : s.lessons.map((l) => ({ l }))
  ).filter((x) => x.l);
  // Keep teacher-added lessons selectable without assigning them guessed dates.
  const scheduled = new Set(order.map(x => x.l.id));
  const choices = dated
    ? [...order, ...s.lessons.filter(l => !scheduled.has(l.id)).map(l => ({ l }))]
    : order;
  const at = choices.findIndex((x) => x.l.id === p.classAt?.[s.id]);
  const due =
    at >= order.length ? [choices[at]] :
    at >= 0 ? order.slice(0, at + 1) : dated ? order.filter((x) => x.start <= d) : [];
  const current = due.at(-1) || null;
  const gaps = due.slice(0, -1).map((x) => x.l).filter((l) => !finished(l));
  return {
    order: choices.map((x) => x.l),
    calendarActive: Boolean(dated),
    chosen: at >= 0,
    start: at >= 0 ? null : current?.start || null,
    current: current?.l || null,
    due: due.length,
    done: due.filter((x) => finished(x.l)).length,
    gaps,
  };
}

// Only ever raises progress, and only on the lessons passed in.
export const markCovered = (subjects, id, lessons) => {
  const ids = new Set(lessons.map((l) => l.id));
  return subjects.map((s) =>
    s.id !== id
      ? s
      : { ...s, lessons: s.lessons.map((l) => (ids.has(l.id) ? { ...l, stage: 2, ex: true } : l)) },
  );
};
