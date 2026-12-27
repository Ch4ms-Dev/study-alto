import { cookies, headers } from "next/headers";
import Home from "./home";
import { pickLanguage } from "./i18n.mjs";
import front from "./lang/front.json";
export default async function Page() {
  const lang = pickLanguage((await cookies()).get("alto-lang")?.value, (await headers()).get("accept-language"));
  return <Home lang={lang} words={lang === "en" ? {} : front.fr} />;
}
