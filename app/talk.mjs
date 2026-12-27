// Tells small talk from a question, so "Hey" is never treated as an exercise.
const words = {
  hello: "hey hi hello yo hola salut slt coucou cc bonjour bonsoir bjr salam slm salem salama wesh labas ahlan السلام سلام مرحبا اهلا",
  thanks: "merci mrc thanks thank thx ty chokran choukran shukran شكرا",
  bye: "bye ciao beslama bslama",
  ok: "ok okay okey dac daccord d'accord yes no oui non yeah yep nope nice cool super parfait perfect lol mdr haha test",
};
const filler = new Set("you u toi vous a the le la mon ma my bro sir prof coach there again tout monde all everyone beaucoup much so very man mec khoya alikoum عليكم jazilan جزيلا comment how are ca ça va cv vas tu are doing good bien et and i im i'm je suis".split(" "));
const kinds = Object.entries(words).map(([kind, list]) => [kind, new Set(list.split(" "))]);
export function smallTalk(text) {
  const t = text.toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{N}'+=^/*\s-]/gu, " ").trim();
  if (/^(?:who are you|what (?:are|can) you(?: do)?|(?:tu es|t'es|c'est) qui|qui es[- ]tu|que peux[- ]tu faire|tu (?:peux|sais) faire quoi|help(?: me)?|aide[- ]moi|aide)$/.test(t)) return "who";
  if (/^(?:how are (?:you|u)(?: doing)?|(?:comment )?(?:ça|ca) va|cv|comment (?:vas tu|tu vas|allez[- ]vous))(?: bien)?$/.test(t)) return "hello";
  const all = t.split(/\s+/).filter(Boolean);
  // Punctuation, one symbol or the same letter again and again say nothing.
  if (!all.length || /^(.)\1*$/u.test(t)) return "empty";
  if (all.length > 7) return "";
  // Letters drawn out for effect: heyyy, saluuut.
  const short = (w) => w.replace(/(.)\1{2,}/gu, "$1");
  for (const [kind, set] of kinds)
    if (all.some((w) => set.has(w) || set.has(short(w))) && all.every((w) => filler.has(w) || kinds.some(([, x]) => x.has(w) || x.has(short(w))))) return kind;
  return "";
}
