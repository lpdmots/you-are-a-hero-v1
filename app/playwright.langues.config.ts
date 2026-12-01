import { defineConfig } from "@playwright/test";
import base from "./playwright.config";

/**
 * Les vingt parcours des langues (F16.10) : cinq par langue, dans l'application compilée, **langues ouvertes**, sur le
 * domaine des langues (`onceuponaclassroom.localhost`). À part de la suite française, qui joue le site langues fermées :
 *   npm run test:parcours:langues
 *   npm run test:parcours:langues -- -g "en allemand"
 * L'IA et Stripe sont simulés, comme dans la suite (playwright.config.ts) : aucun fournisseur n'est appelé.
 */
const serveur = base.webServer as Exclude<typeof base.webServer, unknown[] | undefined>;
export default defineConfig({
  ...base,
  testDir: "tests/parcours-langues",
  webServer: { ...serveur, env: { ...serveur.env, LANGUES_OUVERTES: "1" } },
});
