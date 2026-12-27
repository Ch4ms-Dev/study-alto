import next from "eslint-config-next/core-web-vitals";

export default [
  // Built, downloaded or vendored files.
  { ignores: ["dist/", ".next/", ".wrangler/", ".vinext/", "out/", "public/", "vendor/", "components/ui/", "scripts/vite/", "next-env.d.ts"] },
  ...next,
  {
    rules: {
      // The app does not use the React Compiler, which these rules prepare code for.
      "react-hooks/set-state-in-effect": "off",
      "react-hooks/immutability": "off",
      "react-hooks/refs": "off",
      "react-hooks/globals": "off",
      "react-hooks/use-memo": "off",
      // Pictures are small static files. The Worker has no image optimiser.
      "@next/next/no-img-element": "off",
    },
  },
];
