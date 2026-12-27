// Diagrams to colour and name. Our own drawings, simplified: not to scale.
// Each part: [name, path, line width]. A line width means the outline itself is the part.
const cristae = "M75 150Q80 88 112 84Q124 88 121 168Q125 182 136 168L139 76Q151 66 162 76L164 182Q174 194 184 182L186 68Q200 60 212 68L214 188Q225 200 234 188L236 72Q249 66 260 76L262 178Q273 190 282 176L285 94Q325 108 330 150Q320 218 205 226Q85 218 75 150Z";
const ring = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const box = (x, y, w, h) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const each = (list, f) => list.map(f).join("");
export const diagrams = {
  svt0: { title: "La mitochondrie", parts: [
    ["Membrane externe", "M20 150A182 112 0 1 0 384 150A182 112 0 1 0 20 150Z"],
    ["Espace intermembranaire", "M32 150A170 100 0 1 0 372 150A170 100 0 1 0 32 150Z"],
    ["Membrane interne et crêtes", cristae, 15],
    ["Matrice", cristae],
    ["ADN mitochondrial", ring(98, 170, 10) + ring(306, 160, 10)],
  ] },
  svt1: { title: "Le sarcomère", parts: [
    ["Bande claire (I)", box(20, 50, 75, 200) + box(305, 50, 75, 200)],
    ["Bande sombre (A)", box(95, 50, 210, 200)],
    ["Zone H", box(160, 50, 80, 200)],
    ["Actine (filaments fins)", each([75, 115, 155, 195, 220], (y) => box(26, y, 134, 6) + box(240, y, 134, 6))],
    ["Myosine (filaments épais)", each([91, 131, 171, 206], (y) => box(95, y, 210, 11))],
    ["Stries Z", box(14, 40, 12, 220) + box(374, 40, 12, 220)],
  ] },
  svt2: { title: "La molécule d’ADN", parts: [
    ["Acide phosphorique", each([45, 115, 185, 255], (y) => ring(70, y, 13) + ring(330, y, 13))],
    ["Désoxyribose", each([60, 130, 200], (y) => `M108 ${y + 4}l18 14-7 22h-22l-7-22ZM292 ${y + 4}l18 14-7 22h-22l-7-22Z`)],
    ["Adénine (A)", box(126, 68, 80, 24) + box(188, 208, 86, 24)],
    ["Thymine (T)", box(210, 68, 64, 24) + box(126, 208, 58, 24)],
    ["Cytosine (C)", box(126, 138, 64, 24)],
    ["Guanine (G)", box(194, 138, 80, 24)],
  ] },
  svt3: { title: "La traduction", parts: [
    ["Grande sous-unité du ribosome", "M95 175Q85 60 200 55Q315 60 305 175Z"],
    ["Petite sous-unité du ribosome", "M105 202H295Q300 250 200 254Q100 250 105 202Z"],
    ["ARNm", "M15 180H385V197H15Z"],
    ["ARNt", "M150 178V120q-18-10-6-28 14-12 26 2 10 18-8 26V178ZM230 178V120q-18-10-6-28 14-12 26 2 10 18-8 26V178Z"],
    ["Acides aminés", ring(156, 70, 13) + ring(236, 70, 13) + ring(130, 48, 13) + ring(106, 28, 13)],
  ] },
  svt4: { title: "Le brassage intrachromosomique", parts: [
    ["Chromosome d’origine paternelle", "M80 35h22v230h-22ZM134 35h22v150h-22Z"],
    ["Chromosome d’origine maternelle", "M298 35h22v230h-22ZM244 35h22v150h-22Z"],
    ["Segment maternel échangé", box(134, 189, 22, 76)],
    ["Segment paternel échangé", box(244, 189, 22, 76)],
    ["Centromères", box(74, 118, 88, 20) + box(238, 118, 88, 20)],
  ] },
  svt11: { title: "La subduction", parts: [
    ["Asthénosphère", box(10, 60, 380, 220)],
    ["Manteau lithosphérique", "M10 128H150Q225 140 330 280H270Q190 178 140 168H10ZM215 150H390V200H262Q240 170 215 150Z"],
    ["Croûte océanique", "M10 108H155Q235 122 350 280H330Q225 140 150 128H10Z"],
    ["Croûte continentale", "M190 122L225 96 262 84 290 45 306 45 332 84 390 92V152H222Q208 134 190 122Z"],
    ["Océan", "M10 88H214L190 122Q172 110 155 108H10Z"],
    ["Prisme d’accrétion", "M155 108Q180 92 222 98L190 122Q172 111 155 108Z"],
    ["Magma", "M288 206q-16-22 4-40Q300 100 295 48h8Q310 120 304 166q20 20 2 40-9 9-18 0Z"],
  ] },
  svt14: { title: "Un granite intrusif", parts: [
    ["Roches encaissantes", "M10 60H390V280H10Z"],
    ["Auréole de métamorphisme", "M55 280Q62 120 200 100Q338 120 345 280Z"],
    ["Granite", "M95 280Q100 160 200 142Q300 160 305 280Z"],
    ["Enclaves", ring(165, 215, 11) + ring(228, 190, 8) + ring(238, 246, 10)],
  ] },
  pc14: { title: "Le montage de titrage", parts: [
    ["Agitateur magnétique", "M80 252H270L280 285H70Z"],
    ["Bécher", "M108 160H242V250H108Z"],
    ["Solution titrée", "M114 194H236V244H114Z"],
    ["Burette", "M160 12H190V120L180 132V146H170V132L160 120Z"],
    ["Solution titrante", "M165 40H185V116L175 126 165 116Z"],
    ["Sonde du pH-mètre", "M212 110h12v112q-6 10-12 0Z"],
    ["pH-mètre", "M290 90H380V160H290Z"],
    ["Barreau aimanté", "M152 230h46v9h-46Z"],
  ] },
  pc21: { title: "La pile zinc–cuivre", parts: [
    ["Solution de Zn²⁺", "M40 170H170V265H40Z"],
    ["Solution de Cu²⁺", "M230 170H360V265H230Z"],
    ["Pont salin", "M128 215V110H272V215H252V130H148V215Z"],
    ["Électrode de zinc (anode, pôle −)", box(70, 75, 24, 165)],
    ["Électrode de cuivre (cathode, pôle +)", box(306, 75, 24, 165)],
    ["Fils : trajet des électrons", "M78 75V30H322V75H314V38H86V75Z"],
  ] },
  pc31: { title: "Le chauffage à reflux", parts: [
    ["Chauffe-ballon", "M105 200H295L280 280H120Z"],
    ["Ballon", "M186 130H214V162A56 56 0 1 1 186 162Z"],
    ["Mélange réactionnel", "M146 218H254A54 54 0 0 1 146 218Z"],
    ["Réfrigérant à eau", "M176 25H224V122H176Z"],
    ["Tube intérieur", "M193 12H207V132H193Z"],
    ["Entrée de l’eau froide (en bas)", "M224 100H275V112H224Z"],
    ["Sortie de l’eau (en haut)", "M125 34H176V46H125Z"],
  ] },
};
const same = { pc30: "pc31", pc13: "pc14" };
export const diagramFor = (lesson) => (Object.hasOwn(diagrams, lesson) ? lesson : same[lesson]);
