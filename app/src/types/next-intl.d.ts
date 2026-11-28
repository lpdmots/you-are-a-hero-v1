import type { Langue } from "@/langues/langues";
import type { Catalogue } from "@/langues/messages/fr";

// Les clés des textes et les langues, vérifiées à la compilation (F16-AC37)
declare module "next-intl" {
  interface AppConfig {
    Locale: Langue;
    Messages: Catalogue;
  }
}
