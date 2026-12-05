/**
 * Les deux livres de sa classe (CE2-CM1-CM2 de Müllheim), publiés en français et traduits pour la bibliothèque des
 * autres langues (4 décembre 2026) : leur dossier, leur adresse et ce que la bibliothèque dit d'eux. La présentation
 * traduit celle qu'il a écrite en français ; « écrit par des élèves, traduit du français » est dans la ligne de la
 * classe, sur la page de titre. Ce ne sont pas des livres d'exemple du site (`domaine/livres-d-exemple.ts`).
 */
import type { Langue } from "@/langues/langues";

export const LIVRES_DE_LA_CLASSE = ["labyrinthe", "electro"] as const;
export type LivreDeLaClasse = (typeof LIVRES_DE_LA_CLASSE)[number];

export const DOSSIERS_DE_LA_CLASSE: Record<LivreDeLaClasse, string> = { labyrinthe: "le-labyrinthe-oublie", electro: "electro-nick" };

/** « Electro Nick » est le même titre dans les quatre langues : son adresse prend le sous-titre. */
export const ADRESSES_DE_LA_CLASSE: Record<Exclude<Langue, "fr">, Record<LivreDeLaClasse, string>> = {
  en: { labyrinthe: "the-forgotten-labyrinth", electro: "electro-nick-the-last-prototype" },
  de: { labyrinthe: "das-vergessene-labyrinth", electro: "electro-nick-der-letzte-prototyp" },
  es: { labyrinthe: "el-laberinto-olvidado", electro: "electro-nick-el-ultimo-prototipo" },
  it: { labyrinthe: "il-labirinto-dimenticato", electro: "electro-nick-l-ultimo-prototipo" },
};

export const PRESENTATIONS_DE_LA_CLASSE: Record<Exclude<Langue, "fr">, Record<LivreDeLaClasse, string>> = {
  en: {
    labyrinthe: "It’s the holidays at your grandparents’ house, and you’re bored. In the attic, you find an old game with golden letters. You move your counter forward… and you vanish from the attic.",
    electro: "You are an astronaut, sent to a planet that no longer answers. It looks a bit like Earth; it’s up to you to find out what happened there, and to repair what can still be repaired.",
  },
  de: {
    labyrinthe: "Du verbringst die Ferien bei deinen Großeltern und langweilst dich. Auf dem Dachboden findest du ein altes Spiel mit goldenen Buchstaben. Du ziehst deine Spielfigur vor … und verschwindest vom Dachboden.",
    electro: "Du bist Astronaut und wirst auf einen Planeten geschickt, der nicht mehr antwortet. Er sieht ein bisschen aus wie die Erde; finde heraus, was dort passiert ist, und repariere, was sich noch reparieren lässt.",
  },
  es: {
    labyrinthe: "Estás de vacaciones en casa de tus abuelos y te aburres. En el desván encuentras un juego antiguo con letras doradas. Avanzas tu ficha… y desapareces del desván.",
    electro: "Eres astronauta y te envían a un planeta que ya no responde. Se parece un poco a la Tierra; te toca descubrir qué ha pasado allí y reparar lo que todavía se pueda reparar.",
  },
  it: {
    labyrinthe: "Sei in vacanza dai nonni e ti annoi. In soffitta trovi un vecchio gioco dalle lettere d’oro. Muovi la tua pedina… e sparisci dalla soffitta.",
    electro: "Sei un astronauta, inviato su un pianeta che non risponde più. Somiglia un po’ alla Terra; tocca a te scoprire che cosa è successo e riparare ciò che si può ancora riparare.",
  },
};
