// English text is the key. A missing translation falls back to English.
import { createElement, Fragment } from "react";
// Arabic is not offered for now. Its words stay in lang/ar.json and the tests keep them complete.
export const languages = [["en", "English", "EN"], ["fr", "Français", "FR"]];
let lang = "en", words = {};
export const language = () => lang;
export const locale = () => ({ en: "en-GB", fr: "fr-FR", ar: "ar-MA" })[lang];
export const isLanguage = (x) => languages.some(([id]) => id === x);

export async function loadLanguage(id) {
  words = id === "fr" ? (await import("./lang/fr.json")).default : {};
  lang = isLanguage(id) ? id : "en";
}
// The front page ships its few words with the HTML, so it shows at once.
export function useWords(id, list) {
  if (lang === id && Object.keys(words).length >= Object.keys(list).length) return;
  lang = id;
  words = list;
}
// The student's choice first, then the first language of the browser that we have.
// A phone set to Arabic gets French, the language of these lessons.
export function pickLanguage(saved, accept) {
  if (isLanguage(saved)) return saved;
  const asked = (accept || "").split(",").map((x) => {
    const [id, ...rest] = x.trim().toLowerCase().split(";");
    const q = rest.map((r) => r.trim()).find((r) => r.startsWith("q="));
    return { id: id.split("-")[0].replace("ar", "fr"), q: q ? Number(q.slice(2)) || 0 : 1 };
  });
  return asked.filter((x) => x.q > 0 && isLanguage(x.id)).sort((a, b) => b.q - a.q)[0]?.id || "en";
}
// Without a choice, keep the language the server wrote the page in.
export const savedLanguage = () =>
  document.cookie.match(/(?:^|; )alto-lang=(en|fr)/)?.[1] || pickLanguage(document.documentElement.lang);
export function setLanguage(id) {
  document.cookie = "alto-lang=" + id + "; path=/; max-age=31536000; samesite=lax";
  location.reload();
}
// {0}, {1}… are filled in order. The result is text unless an argument is an element.
export function tr(text, ...args) {
  if (typeof text !== "string") return text;
  const key = text.trim();
  const out = Object.hasOwn(words, key) ? text.replace(key, () => words[key]) : text;
  if (!args.length) return out;
  const parts = out.split(/\{(\d)\}/).map((x, i) => (i % 2 ? args[x] : x)).map((x) => (x == null || x === false || x === true ? "" : x));
  return parts.some((x) => typeof x === "object") ? createElement(Fragment, null, ...parts) : parts.join("");
}
