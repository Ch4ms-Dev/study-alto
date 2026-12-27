import { cookies, headers } from "next/headers";
import "./globals.css";
import "./trail.css";
import { pickLanguage } from "./i18n.mjs";
export const metadata = {
  title: "Study Alto • 2ème Bac Study Planner",
  description: "Plan revision, track lessons and practise Moroccan national exams for 2ème Bac Sciences Physiques.",
  icons: { icon: "/icon.svg", apple: "/icon-180.png" },
  manifest: "/manifest.webmanifest",
  metadataBase: new URL("https://study-alto.bac-pc.workers.dev"),
  openGraph: { title: "Study Alto", description: "Révise mieux. Garde de l’avance. 2ème Bac Sciences Physiques.", siteName: "Study Alto", type: "website", url: "/", images: [{ url: "/share.png", width: 1200, height: 630, alt: "Study Alto : Révise mieux. Garde de l’avance." }] },
  twitter: { card: "summary_large_image" },
};
export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#ffffff",
};
export default async function Layout({ children }: { children: React.ReactNode }) {
  const lang = pickLanguage((await cookies()).get("alto-lang")?.value, (await headers()).get("accept-language"));
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <body>{children}</body>
    </html>
  );
}
