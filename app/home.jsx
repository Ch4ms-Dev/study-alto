"use client";
import React, { lazy, Suspense, useEffect, useState } from "react";
import { Account } from "./account";
import { loadLanguage, savedLanguage, useWords } from "./i18n.mjs";
// The planner is a separate download, so visitors get the front page sooner.
// Its full dictionary comes with it.
const Planner = lazy(async () => {
  const [planner] = await Promise.all([import("./planner"), loadLanguage(savedLanguage()).catch(() => {})]);
  return planner;
});

export default function Home({ lang = "en", words = {} }) {
  const [now, change] = useState({ lang, words });
  // Set while rendering, before any child asks for a translation.
  useWords(now.lang, now.words);
  useEffect(() => {
    navigator.serviceWorker?.register("/sw.js").catch(() => {});
    // The saved offline page may be in another language than the student's.
    const mine = savedLanguage();
    if (mine === lang) return;
    document.documentElement.lang = mine;
    document.documentElement.dir = mine === "ar" ? "rtl" : "ltr";
    // The planner's dictionary is already on the device, so this works offline.
    loadLanguage(mine).then(() => change({ lang: mine, words: {} }), () => {});
  }, []);
  return (
    <Account key={now.lang}>
      {(name, account, offline) => (
        <Suspense fallback={<main className="entry" aria-busy="true" />}>
          <Planner username={name} account={account} offline={offline} />
        </Suspense>
      )}
    </Account>
  );
}
