import type { Catalogue } from "../fr";

export const courriels: Catalogue["courriels"] = {
  bonjour: "Buongiorno,",
  signature: "{site} — {adresse}",
  sujet: "{objet} — {site}",
  signalement: {
    sujet: "Abbiamo ricevuto la tua segnalazione",
    texte: "Grazie per la tua segnalazione sul libro «{titre}» (motivo: {motif}). Il team di {site} la esaminerà e deciderà se togliere il libro dalla biblioteca; potrebbe scriverti a questo indirizzo email. Né la classe né chi ha scritto il libro vedranno la tua segnalazione.",
    lien: "Il libro: {lien}",
  },
  motifs: {
    age: "Non adatto all’età dei lettori",
    haine: "Odio o insulti",
    "vie-privee": "Privacy",
    droits: "Diritto d’autore",
    autre: "Altro",
  },
  retire: {
    sujet: "«{titre}» non è più nella biblioteca",
    texte: "Abbiamo tolto «{titre}» dalla biblioteca.",
    suite: "Il tuo progetto è rimasto com’era: non è stato cancellato nulla. Puoi correggere il libro e proporlo di nuovo alla biblioteca da «Stampare e condividere».",
  },
  publie: {
    sujet: "«{titre}» è nella biblioteca",
    sujetMiseAJour: "«{titre}» è stato aggiornato nella biblioteca",
    texte: "«{titre}» è stato pubblicato nella biblioteca del sito: chiunque può leggerlo, senza account.",
    miseAJour: "L’aggiornamento di «{titre}» è stato pubblicato: la biblioteca mostra ora la nuova versione, allo stesso indirizzo.",
    adresse: "Il link da condividere con le famiglie: {lien}",
    retirer: "Puoi togliere il libro dalla biblioteca in qualsiasi momento, da «Stampare e condividere».",
  },
  refuse: {
    sujet: "«{titre}» non è stato pubblicato",
    sujetMiseAJour: "L’aggiornamento di «{titre}» non è stato pubblicato",
    texte: "«{titre}» non è stato pubblicato nella biblioteca del sito.",
    miseAJour: "L’aggiornamento di «{titre}» non è stato pubblicato. La biblioteca mostra ancora la versione precedente.",
    suite: "Puoi correggere il libro e proporlo di nuovo alla biblioteca da «Stampare e condividere».",
  },
  motifsDeRefus: {
    contenu: "Contenuto non adatto all’età dei lettori.",
    droits: "Un personaggio o un testo protetto dal diritto d’autore.",
    autre: "Altro.",
  },
  leMotif: "Il motivo:",
  enSavoirPlus: "Se hai domande, scrivi a {contact}.",
  partageRetire: {
    sujet: "Il tuo libro «{titre}» non è più condiviso",
    texte: "Abbiamo ricevuto una segnalazione sul libro «{titre}» e abbiamo interrotto la condivisione: il link di lettura non funziona più e le tue classi non possono leggerlo.",
    suite: "Il tuo progetto è rimasto com’era: non è stato cancellato nulla.",
  },
  inactif: {
    sujet: "Il tuo account sarà eliminato tra trenta giorni",
    texte: "Non accedi al tuo account {site} da cinque anni.",
    suite: "Se non accedi entro trenta giorni, il tuo account sarà eliminato definitivamente insieme ai tuoi progetti, alle tue classi e alle tue immagini; i tuoi libri condivisi non si potranno più leggere.",
    garder: "Per conservare l’account, basta accedere una volta:",
  },
  compte: {
    confirmation: {
      titre: "Conferma il tuo indirizzo email",
      texte: "Per attivare il tuo account, conferma il tuo indirizzo email.",
      bouton: "Conferma il mio indirizzo",
      note: "Questo link è valido per un’ora e si apre anche sul telefono. Se non hai creato un account, ignora questa email: non verrà attivato nulla.",
    },
    motDePasse: {
      titre: "Scegli una nuova password",
      texte: "Hai chiesto una nuova password.",
      bouton: "Scegli una nuova password",
      note: "Questo link è valido per un’ora, nel browser da cui hai fatto la richiesta. Se non hai chiesto nulla, ignora questa email: la tua password non cambierà.",
    },
    adresse: {
      titre: "Conferma il cambio di indirizzo email",
      texte: "Hai chiesto di cambiare l’indirizzo email del tuo account in {adresse}. Conferma il cambio.",
      bouton: "Conferma il cambio",
      note: "Questo link è valido per un’ora. Se è arrivata un’email anche all’altro tuo indirizzo, apri anche quel link: il cambio avviene quando entrambi sono confermati. Se non hai chiesto nulla, ignora questa email: il tuo indirizzo non cambierà.",
    },
    existant: {
      titre: "Hai già un account",
      texte: "Qualcuno ha cercato di creare un account con questo indirizzo email, ma ne esiste già uno. Accedi con la tua password o con Google; se hai dimenticato la password, scegline una nuova.",
      bouton: "Accedi",
      oubli: "Scegli una nuova password",
      note: "Se la richiesta non viene da te, ignora questa email: nel tuo account non è cambiato nulla.",
    },
    copier: "Se il pulsante non funziona, copia questo link nel tuo browser:",
    question: "Hai una domanda?",
    pourquoi: "Ricevi questa email perché il tuo indirizzo è stato inserito su {site}.",
  },
};
