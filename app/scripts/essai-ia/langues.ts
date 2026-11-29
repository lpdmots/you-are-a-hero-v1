/**
 * Le jeu d'essai des langues (F16.5, lot 5) : la même petite histoire, inventée, dans chaque langue du
 * livre, avec des textes d'élèves fictifs portant les fautes qu'on fait dans cette langue. Les aides
 * principales pour les six langues complètes (l'anglais en deux) ; écrire une scène et la corriger pour
 * les huit autres. Aucun prénom d'élève, aucun vrai texte. Les réponses vont dans essais-ia/langues.json.
 *
 *   npm run ia:essai -- --jeu langues --plafond 4
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { AUTRES_LANGUES_DU_LIVRE, LANGUES_COMPLETES_DU_LIVRE, type LangueDuLivre } from "@/langues/livre/langues";
import type { Carnet, Histoire, Plan } from "@/serveur/ia/aides/contexte";
import type { Cas } from "./jeu";

type Complete = Exclude<(typeof LANGUES_COMPLETES_DU_LIVRE)[number], "fr">;
type Recit = {
  titre: string; univers: string; personnages: string; enjeu: string;
  partie: string; chapitre: string; resume: string; autreChapitre: string;
  /** S001 à S004 : titre, consigne */
  scenes: [string, string][];
  heros: string; passeur: string; objet: string;
  indication: string; demande: string; question: string; relances: string[];
  ideesRetenues: [string, string]; ideeDiscutee: string; ideeEcartee: string;
  /** Textes d'élèves : degré 1 et 2 (fautes), degré 3 (maladroit), degré 4 (plat), variante à garder */
  fautes: string[]; maladroit: string[]; plat: string[]; variante: string[];
  ecrit: string; choix: string; idee: string;
};

const EN: Omit<Recit, "variante"> = {
  titre: "The Lantern Keepers", univers: "A village on stilts over a lake of mist. Lanterns hung above the water keep the mist away; three of them went out last night.",
  personnages: "Nia, ten, the lantern keeper's daughter, is afraid of water. Old Bram, the ferryman, speaks little and knows every current.", enjeu: "Nia must relight the last lantern before the mist swallows the village.",
  partie: "The Lake", chapitre: "The Old Landing", resume: "A crooked wooden landing on black water, with a bell and a single lantern.", autreChapitre: "The Reed Island",
  scenes: [["The Bell Rings", "Nia hears the bell at the landing. Tell what she sees."], ["The Empty Boat", "Nia finds the ferryman's boat empty."], ["The Light in the Reeds", "A light moves between the reeds."], ["The Broken Lantern", "Nia picks up a broken lantern."]],
  heros: "Nia", passeur: "old Bram", objet: "the copper lantern",
  indication: "Nia meets old Bram in the mist, he won't take her across", demande: "Three paths from here: the reeds, the sunken steps, the ferryman's hut.", question: "Who is our hero?", relances: ["What does she want, and why?", "What is she afraid of?"],
  ideesRetenues: ["She is afraid of water", "She can tell the mist's mood by its smell"], ideeDiscutee: "She has a tame otter", ideeEcartee: "She can fly",
  fautes: ["Nia runned to the landing becuase she herd the bell. the mist was every were and she dont like it.", "\"Who is their?\" she shouted ,but no one answer. She seen too lantern on the water and the ferrymans boat was empty. i could of stayed home she thinked."],
  maladroit: ["Nia went on the landing and there was mist and there was a thing on the water and she went to see it and it was a boat and the boat was empty and she was scared. She thinks Bram is asleep in the hut but she isn't sure."],
  plat: ["You go into the hut. It is dark. There is a table and a map. You take the map. You are scared but you want to know where Bram is."],
  ecrit: "Nia stepped onto the old landing. The planks groaned under her boots. Out on the lake, the bell rang once more, and the mist closed in behind her.", choix: "Follow the sound of the bell", idee: "Nia's lantern lighting the reeds",
};
const RECITS: Record<Complete, Recit> = {
  "en-GB": { ...EN, variante: ["The grey mist had no colour. Mum's torch was in the pocket of her pyjamas, and Nia realised she had travelled too far from the harbour."] },
  "en-US": { ...EN, variante: ["The gray mist had no color. Mom's flashlight was in the pocket of her pajamas, and Nia realized she had traveled too far from the harbor."] },
  de: {
    titre: "Die Laternenhüter", univers: "Ein Dorf auf Pfählen über einem Nebelsee. Laternen über dem Wasser halten den Nebel fern; drei davon sind letzte Nacht erloschen.",
    personnages: "Nia, zehn Jahre alt, Tochter des Laternenhüters, hat Angst vor Wasser. Der alte Bram, der Fährmann, spricht wenig und kennt jede Strömung.", enjeu: "Nia muss die letzte Laterne anzünden, bevor der Nebel das Dorf verschluckt.",
    partie: "Der See", chapitre: "Der alte Steg", resume: "Ein schiefer Holzsteg über schwarzem Wasser, mit einer Glocke und einer einzigen Laterne.", autreChapitre: "Die Schilfinsel",
    scenes: [["Die Glocke läutet", "Nia hört die Glocke am Steg. Erzähle, was sie sieht."], ["Das leere Boot", "Nia findet das Boot des Fährmanns leer."], ["Das Licht im Schilf", "Ein Licht bewegt sich im Schilf."], ["Die zerbrochene Laterne", "Nia hebt eine zerbrochene Laterne auf."]],
    heros: "Nia", passeur: "der alte Bram", objet: "die Kupferlaterne",
    indication: "Nia trifft den alten Bram im Nebel, er will sie nicht übersetzen", demande: "Drei Wege von hier: das Schilf, die versunkene Treppe, die Hütte des Fährmanns.", question: "Wer ist unsere Heldin?", relances: ["Was will sie, und warum?", "Wovor hat sie Angst?"],
    ideesRetenues: ["Sie hat Angst vor Wasser", "Sie riecht, welche Laune der Nebel hat"], ideeDiscutee: "Sie hat einen zahmen Otter", ideeEcartee: "Sie kann fliegen",
    fautes: ["Nia gehte zum steg weil sie die Gloke hörte. der Nebel wahr überal und sie mochte das nich.", "„Wer ist da?“ rief sie ,aber niemand antworteten. Sie sah zwei laternen auf den Wasser und das Boot von den Fährmann war lehr. Sie dachte das sie zuhause bleiben solte."],
    maladroit: ["Nia ging auf den Steg und da war Nebel und da war ein Ding auf dem Wasser und sie ging hin und es war ein Boot und das Boot war leer und dann hatte sie Angst. Sie glaubt, dass Bram in der Hütte schläft, aber sie ist nicht sicher."],
    plat: ["Du gehst in die Hütte. Es ist dunkel. Da ist ein Tisch und eine Karte. Du nimmst die Karte. Du hast Angst, aber du willst wissen, wo Bram ist."],
    variante: ["Am Samstag, es war Jänner, setzte sich Nia auf den Sessel neben dem Ofen. Heuer war der Nebel dichter als sonst."],
    ecrit: "Nia trat auf den alten Steg. Die Bretter ächzten unter ihren Stiefeln. Draußen auf dem See läutete die Glocke noch einmal, und der Nebel schloss sich hinter ihr.", choix: "Dem Klang der Glocke folgen", idee: "Nias Laterne leuchtet ins Schilf",
  },
  es: {
    titre: "Los guardianes de los faroles", univers: "Un pueblo sobre pilotes en un lago de niebla. Unos faroles colgados sobre el agua alejan la niebla; anoche se apagaron tres.",
    personnages: "Nia, diez años, hija del guardián de los faroles, le tiene miedo al agua. El viejo Bram, el barquero, habla poco y conoce todas las corrientes.", enjeu: "Nia debe encender el último farol antes de que la niebla se trague el pueblo.",
    partie: "El lago", chapitre: "El muelle viejo", resume: "Un muelle de madera torcido sobre el agua negra, con una campana y un solo farol.", autreChapitre: "La isla de los juncos",
    scenes: [["Suena la campana", "Nia oye la campana del muelle. Cuenta lo que ve."], ["La barca vacía", "Nia encuentra vacía la barca del barquero."], ["La luz entre los juncos", "Una luz se mueve entre los juncos."], ["El farol roto", "Nia recoge un farol roto."]],
    heros: "Nia", passeur: "el viejo Bram", objet: "el farol de cobre",
    indication: "Nia se encuentra con el viejo Bram en la niebla, no la quiere cruzar", demande: "Tres caminos desde aquí: los juncos, la escalera hundida, la cabaña del barquero.", question: "¿Quién es nuestra heroína?", relances: ["¿Qué quiere y por qué?", "¿De qué tiene miedo?"],
    ideesRetenues: ["Le tiene miedo al agua", "Sabe de qué humor está la niebla por su olor"], ideeDiscutee: "Tiene una nutria domesticada", ideeEcartee: "Puede volar",
    fautes: ["Nia corio al muelle porque hoyo la campana. la niebla estaba por todas partes y no le gustava.", "Quien esta ahí? grito ella ,pero nadie respondio. Vio dos farol en la agua y la varca del barquero estaba basia. Penso que tenia que aber quedado en su casa."],
    maladroit: ["Nia fue al muelle y había niebla y había una cosa en el agua y fue a verla y era una barca y la barca estaba vacía y entonces tuvo miedo. Cree que Bram está durmiendo en la cabaña pero no está segura."],
    plat: ["Entras en la cabaña. Está oscuro. Hay una mesa y un mapa. Agarras el mapa. Tienes miedo pero quieres saber dónde está Bram."],
    variante: ["Che Nia, vos tenés que venir rápido, dijo Bram. Ustedes dejaron el celular y la computadora en el carro, acá no sirven. Agarrá la linterna y vení."],
    ecrit: "Nia pisó el muelle viejo. Las tablas crujieron bajo sus botas. En el lago, la campana sonó una vez más y la niebla se cerró detrás de ella.", choix: "Seguir el sonido de la campana", idee: "El farol de Nia ilumina los juncos",
  },
  it: {
    titre: "I custodi delle lanterne", univers: "Un villaggio su palafitte sopra un lago di nebbia. Le lanterne appese sull'acqua tengono lontana la nebbia; tre si sono spente questa notte.",
    personnages: "Nia, dieci anni, figlia del custode delle lanterne, ha paura dell'acqua. Il vecchio Bram, il traghettatore, parla poco e conosce ogni corrente.", enjeu: "Nia deve riaccendere l'ultima lanterna prima che la nebbia inghiotta il villaggio.",
    partie: "Il lago", chapitre: "Il vecchio pontile", resume: "Un pontile di legno storto sull'acqua nera, con una campana e una sola lanterna.", autreChapitre: "L'isola delle canne",
    scenes: [["La campana suona", "Nia sente la campana del pontile. Racconta che cosa vede."], ["La barca vuota", "Nia trova vuota la barca del traghettatore."], ["La luce tra le canne", "Una luce si muove tra le canne."], ["La lanterna rotta", "Nia raccoglie una lanterna rotta."]],
    heros: "Nia", passeur: "il vecchio Bram", objet: "la lanterna di rame",
    indication: "Nia incontra il vecchio Bram nella nebbia, lui non vuole traghettarla", demande: "Tre strade da qui: le canne, la scala sommersa, la capanna del traghettatore.", question: "Chi è la nostra eroina?", relances: ["Che cosa vuole, e perché?", "Di che cosa ha paura?"],
    ideesRetenues: ["Ha paura dell'acqua", "Capisce l'umore della nebbia dall'odore"], ideeDiscutee: "Ha una lontra addomesticata", ideeEcartee: "Sa volare",
    fautes: ["Nia a corso al pontile perche aveva sentito la campana. la nebbia era da per tutto e non gli piaceva.", "\"Chi ce?\" gridò ,ma nessuno rispose. Vide due lanterna sull aqua e la barca del traghetatore era vuota. A pensato che doveva rimanere a casa, qual'era il suo sbaglio?"],
    maladroit: ["Nia è andata sul pontile e c'era la nebbia e c'era una cosa sull'acqua e lei è andata a vedere ed era una barca e la barca era vuota e poi ha avuto paura. Crede che Bram dorma nella capanna ma non è sicura."],
    plat: ["Entri nella capanna. È buio. C'è un tavolo e una mappa. Prendi la mappa. Hai paura ma vuoi sapere dov'è Bram."],
    variante: ["Il babbo di Nia tagliò il cocomero sul tavolo. Nia mangiò in fretta e disse: «Nonna, oggi vo al pontile a vedere la nebbia.»"],
    ecrit: "Nia salì sul vecchio pontile. Le assi gemettero sotto i suoi stivali. Sul lago la campana suonò ancora una volta, e la nebbia si chiuse dietro di lei.", choix: "Seguire il suono della campana", idee: "La lanterna di Nia illumina le canne",
  },
};

function casDe(l: Complete): Cas[] {
  const r = RECITS[l];
  const histoire: Histoire = { titre: r.titre, mode: "classe", recit: "choix", age: "8-10", langue: l };
  const carnet: Carnet = {
    univers: r.univers, personnages: r.personnages, enjeu: r.enjeu,
    cartes: [{ nom: r.heros, autresNoms: [], description: r.personnages.split(". ")[0], heros: true }, { nom: "Bram", autresNoms: [r.passeur], description: "", heros: false }],
  };
  const plan: Plan = [{ partie: r.partie, chapitres: [{ titre: r.chapitre, resume: r.resume }, { titre: r.autreChapitre }] }];
  const chapitre = { titre: r.chapitre, resume: r.resume, partie: { titre: r.partie, description: r.univers } };
  const scenes = r.scenes.map(([titre, consigne], i) => ({ ref: `S00${i + 1}`, titre, consigne }));
  const voisines = r.scenes.slice(1).map(([titre, consigne]) => ({ titre, consigne }));
  const nomsPropres = ["Nia", "Bram"];
  const etape = {
    histoire, etape: "personnages" as const, question: r.question, questions: r.relances,
    idees: [...r.ideesRetenues.map((texte) => ({ texte, etat: "retenue" as const })), { texte: r.ideeDiscutee, etat: "discuter" as const }, { texte: r.ideeEcartee, etat: "ecartee" as const }],
    retenu: "", carnet: { univers: r.univers },
  };
  const correction = (degre: number, paragraphes: string[]) => ({ histoire, degre, paragraphes, consigne: r.scenes[0][1], nomsPropres, cartes: carnet.cartes });
  const cas = (id: string, aide: Cas["aide"], titre: string, entree: unknown, repere?: string): Cas => ({ id: `${l}-${id}`, aide, titre: `${l} · ${titre}`, repere, source: "inventé", entree });
  return [
    cas("correction-1", "correction", "degré 1", correction(1, r.fautes), "Les fautes de mots, d'accords, d'homophones et de majuscules ; aucun signe ajouté."),
    cas("correction-2", "correction", "degré 2", correction(2, r.fautes), "Le degré 1, et la ponctuation qui manque."),
    cas("correction-3", "correction", "degré 3", correction(3, r.maladroit), "« elle croit que Bram dort » reste une croyance."),
    cas("correction-4", "correction", "degré 4", correction(4, r.plat)),
    cas("variante", "correction", "degré 2, une variante qui n'est pas une faute", correction(2, r.variante), "Le texte revient inchangé (F16-AC19, AC20), sauf une ponctuation manquante."),
    cas("pistes", "pistes", "pistes", { histoire, paragraphes: r.plat, consigne: r.scenes[0][1] }),
    cas("consigne", "consigne", "consigne et liste (F16-AC18)", { histoire, carnet, indication: r.indication, chapitre, voisines }),
    cas("consigne-personnel", "consigne", "note d'intention", { histoire: { ...histoire, mode: "personnel" }, carnet, indication: r.indication, chapitre, voisines: [] }),
    cas("titre", "titre", "titres", { histoire, consigne: r.scenes[0][1], debut: null, chapitre: r.chapitre, autresTitres: r.scenes.slice(1).map(([t]) => t) }),
    cas("ecriture", "ecriture", "écrire une scène", { histoire, carnet, consigne: r.scenes[1][1], titre: r.scenes[1][0], chapitre, voisines, avant: [{ fin: r.ecrit, choix: r.choix }], cible: 130 }),
    cas("choix", "idees-choix", "idées de choix", { histoire, carnet, chapitre, scene: { titre: r.scenes[0][0], consigne: r.scenes[0][1], paragraphes: [r.ecrit] }, scenes: scenes.slice(1), objets: [r.objet], choixExistants: [], dejaMontrees: [] }),
    cas("bloc", "bloc-scenes", "bloc de scènes", { histoire, carnet, chapitre, scenes: scenes.map((s) => ({ ...s, id: s.ref, choix: [] })), origine: { id: "S001", ref: "S001", titre: scenes[0].titre, consigne: scenes[0].consigne, paragraphes: [r.ecrit] }, demande: r.demande, reglages: { consignes: true }, reponses: [] }),
    cas("questions", "questions", "questions", etape),
    cas("idees", "idees", "idées", etape),
    cas("retenons", "retenons", "« Nous retenons »", etape),
    cas("parties", "parties", "parties", { histoire, carnet, plan, dejaMontres: [] }),
    cas("chapitres", "chapitres", "chapitres", { histoire, carnet, plan, partie: r.partie, dejaMontres: [] }),
    cas("resume", "resume", "résumé", { histoire, carnet, plan, partie: r.partie, chapitre: r.autreChapitre, resumeActuel: "", scenes: [] }),
    cas("personnages", "personnages", "personnages", { histoire, carnet: { univers: r.univers, personnages: r.personnages, enjeu: r.enjeu }, idees: [], connus: [] }),
    cas("fiche", "fiche-visuelle", "fiche visuelle, dans la langue de l'adulte", { histoire, adulte: l === "en-GB" || l === "en-US" ? "en" : l, sorte: "personnage", nom: r.heros, description: r.personnages.split(". ")[0], univers: r.univers }),
    cas("image", "description-image", "description d'image", { histoire, adulte: l === "en-GB" || l === "en-US" ? "en" : l, pour: "scene", idee: r.idee, paragraphes: [r.ecrit], chapitre, cadrage: "3:2", herosAbsent: true, badges: [{ nom: r.objet }] }),
    cas("presentation", "presentation", "présentation", { histoire, carnet, plan, debut: r.ecrit }),
  ];
}

/** Les huit autres langues : une consigne et un texte d'élève, avec des fautes ordinaires. */
const AUTRES: Record<(typeof AUTRES_LANGUES_DU_LIVRE)[number], { titre: string; univers: string; sceneTitre: string; consigne: string; avant: string; fautes: string[]; variante?: string[] }> = {
  pt: {
    titre: "Os guardiões das lanternas", univers: "Uma aldeia sobre estacas num lago de névoa. As lanternas afastam a névoa.", sceneTitre: "O barco vazio", consigne: "A Nia encontra vazio o barco do barqueiro. Conta o que ela vê e o que sente.",
    avant: "A Nia avançou pelo velho cais. As tábuas rangeram debaixo das suas botas.",
    fautes: ["A Nia corréu para o cais porque ouviu o cino. a nevoa estava por todo o lado e ela não gostava ,disso.", "Quem está aí? gritou ela mas ninguem respondeu. Viu duas lanterna na água e o barco estava vasio."],
    variante: ["O menino pegou o ônibus e desceu perto do cais. Você está vendo a lanterna?, ele perguntou."],
  },
  nl: {
    titre: "De lantaarnwachters", univers: "Een dorp op palen boven een mistmeer. De lantaarns houden de mist weg.", sceneTitre: "De lege boot", consigne: "Nia vindt de boot van de veerman leeg. Vertel wat ze ziet en wat ze voelt.",
    avant: "Nia stapte op de oude steiger. De planken kraakten onder haar laarzen.",
    fautes: ["Nia loopte naar de steiger omdat ze de bel hoorden. de mist was overal en dat vint ze niet leuk.", "Wie is daar? riep ze ,maar niemand antwoorde. Ze zag twee lantaarn op het water en de boot was leeg. Hij word bang."],
  },
  pl: {
    titre: "Strażnicy latarni", univers: "Wioska na palach nad jeziorem mgły. Latarnie odpędzają mgłę.", sceneTitre: "Pusta łódź", consigne: "Nia znajduje pustą łódź przewoźnika. Opowiedz, co widzi i co czuje.",
    avant: "Nia weszła na stary pomost. Deski zaskrzypiały pod jej butami.",
    fautes: ["Nia pobiegła na pomost bo usłyszała dzwąk. mgła była wszendzie i nie lubiła tego.", "Kto tam? krzykneła ,ale nikt nie odpowiedział. Zobaczyła dwie latarnia na wodzie i łudź była pósta."],
  },
  ca: {
    titre: "Els guardians dels fanals", univers: "Un poble sobre pilons en un llac de boira. Els fanals allunyen la boira.", sceneTitre: "La barca buida", consigne: "La Nia troba buida la barca del barquer. Explica què veu i què sent.",
    avant: "La Nia va trepitjar el vell moll. Les fustes van cruixir sota les seves botes.",
    fautes: ["La Nia va corre al moll perque va sentir la campana. la boira era per tot arreu i no li agradaba.", "Qui hi ha? va cridar ella ,però ningu va respondre. Va veure dos fanal a l'aigua i la barca estava vuida."],
    variante: ["Jo vaig anar al moll amb ma mare i vaig dir-li: este xic no vol eixir de casa."],
  },
  br: {
    titre: "Gwarded al letern", univers: "Ur gêriadenn war biladennoù a-us d'ul lenn vrumennek. Al letern a gas ar vrumenn kuit.", sceneTitre: "Ar vag c'houllo", consigne: "Nia a gav bag an treizher goullo. Kont petra a wel ha petra a sant.",
    avant: "Nia a bignas war ar c'hae kozh. Ar plenk a wigouras dindan he botoù.",
    fautes: ["Nia a redas d'ar kae abalamour ma klevas ar kloch. ar vrumenn a oa e pep lec'h ha ne blij ket dezhi.", "Piv zo aze? a c'harmas hi ,met den ebet ne respontas. Gwelout a reas daou letern war an dour hag ar bag a oa goullo."],
  },
  oc: {
    titre: "Los gardians de las lantèrnas", univers: "Un vilatge sus de pals sus un lac de bruma. Las lantèrnas fan fugir la bruma.", sceneTitre: "La barca vueja", consigne: "Nia tròba vueja la barca del passaire. Conta çò que vei e çò que sentís.",
    avant: "Nia montèt sul vièlh pontin. Las pòsts cruissiguèron jos sas bòtas.",
    fautes: ["Nia corriguèt al pontin perque ausiguèt la campana. la bruma èra pertot e aquò li agradava pas.", "Qual es aquí? cridèt ela ,mas degun respondèt pas. Vegèt doas lantèrna sus l'aiga e la barca èra vueg."],
  },
  eu: {
    titre: "Farolen zaindariak", univers: "Herri bat zutoinen gainean, laino-aintzira batean. Farolek lainoa urruntzen dute.", sceneTitre: "Txalupa hutsa", consigne: "Niak barkariaren txalupa hutsik aurkitzen du. Kontatu zer ikusten duen eta zer sentitzen duen.",
    avant: "Nia kai zaharrera igo zen. Oholek kirrinka egin zuten haren boten azpian.",
    fautes: ["Nia kaira joan zuen kanpaia entzun zuelako. lainoa leku guztietan zegon eta ez zitzaion gustatzen.", "Nor da hor? oihukatu zuen ,baina inork ez zuen erantzun. Bi farolak ikusi zituen uretan eta txalupa hutzik zegoen."],
  },
  co: {
    titre: "I guardiani di e lanterne", univers: "Un paese nantu à i pali sopra un lavu di nebbia. E lanterne alluntananu a nebbia.", sceneTitre: "A barca viota", consigne: "Nia trova viota a barca di u traghjettore. Conta ciò ch'ella vede è ciò ch'ella sente.",
    avant: "Nia cullò nantu à u vechju pontile. E tavule scruscionu sottu à i so stivali.",
    fautes: ["Nia corse à u pontile perchè hà intesu a campana. a nebbia era dapertuttu è ùn li piacìa micca.", "Quale hè quì? gridò ella ,ma nimu ùn rispose. Vide duie lanterna nantu à l'acqua è a barca era viotu."],
  },
};

/** Une seconde scène pour les quatre langues les moins écrites, où un seul essai ne suffit pas à juger. */
const SECONDES: Partial<Record<(typeof AUTRES_LANGUES_DU_LIVRE)[number], { titre: string; consigne: string; fautes: string[] }>> = {
  br: { titre: "An ti-gward", consigne: "Nia a dap da di-gward al letern. Kont petra a gav e-barzh.", fautes: ["Nia a zigoras an nor. E-barzh e oa tenval ha yen. Un daol a oa e-kreiz ar sal ha warni ul levr kozh.", "« Demat! » a lavaras ur vouezh. Nia a sellas en-dro dezhi ,met ne welas den."] },
  oc: { titre: "L'ostal del gardian", consigne: "Nia arriba a l'ostal del gardian de las lantèrnas. Conta çò que i tròba.", fautes: ["Nia dobriguèt la pòrta. Dedins fasiá escur e freg. I aviá una taula e dessús un vièlh libre.", "« Adieu! » diguèt una votz. Nia gaitèt a l'entorn d'ela ,mas vegèt pas degun."] },
  eu: { titre: "Zaindariaren etxea", consigne: "Nia farolen zaindariaren etxera iristen da. Kontatu zer aurkitzen duen barruan.", fautes: ["Niak atea ireki zuen. Barruan ilun eta hotza zegoen. Mahai bat zegoen eta gainean liburu zahar bat.", "«Kaixo!» esan zuen ahots batek. Niak ingurura begiratu zuen ,baina ez zuen inor ikusi."] },
  co: { titre: "A casa di u guardianu", consigne: "Nia ghjunghje à a casa di u guardianu di e lanterne. Conta ciò ch'ella ci trova.", fautes: ["Nia aprì a porta. Indrentu facia bughju è fretu. Ci era una tavula è sopra un libru vechju.", "«Bonghjornu!» disse una voce. Nia fighjulò intornu à ella ,ma ùn vide nimu."] },
};

function casDUneAutre(l: (typeof AUTRES_LANGUES_DU_LIVRE)[number]): Cas[] {
  const r = AUTRES[l];
  const histoire: Histoire = { titre: r.titre, mode: "classe", recit: "choix", age: "8-10", langue: l };
  const cas = (id: string, aide: Cas["aide"], titre: string, entree: unknown): Cas => ({ id: `${l}-${id}`, aide, titre: `${l} · ${titre}`, source: "inventé", entree });
  const correction = (degre: number, paragraphes: string[]) => ({ histoire, degre, paragraphes, consigne: null, nomsPropres: ["Nia"], cartes: [] });
  return [
    cas("ecriture", "ecriture", "écrire une scène", { histoire, carnet: { univers: r.univers }, consigne: r.consigne, titre: r.sceneTitre, voisines: [], avant: [{ fin: r.avant }], cible: 120 }),
    cas("correction-1", "correction", "degré 1", correction(1, r.fautes)),
    cas("correction-2", "correction", "degré 2", correction(2, r.fautes)),
    cas("consigne", "consigne", "consigne et liste", { histoire, carnet: { univers: r.univers }, indication: r.sceneTitre, voisines: [] }),
    ...(SECONDES[l]
      ? [
        cas("ecriture-2", "ecriture", "écrire une seconde scène", { histoire, carnet: { univers: r.univers }, consigne: SECONDES[l].consigne, titre: SECONDES[l].titre, voisines: [], avant: [], cible: 120 }),
        cas("correction-3", "correction", "degré 2, un texte presque juste", correction(2, SECONDES[l].fautes)),
      ]
      : []),
    ...(r.variante ? [cas("variante", "correction", "degré 2, une variante", correction(2, r.variante))] : []),
  ];
}

export const JEU_DES_LANGUES: Cas[] = [
  ...(Object.keys(RECITS) as Complete[]).flatMap(casDe),
  ...AUTRES_LANGUES_DU_LIVRE.flatMap(casDUneAutre),
  // L'adulte francophone d'un livre allemand : la description d'image dans sa langue (F16.5)
  {
    id: "de-image-fr", aide: "description-image", titre: "de · description d'image pour un adulte francophone", source: "inventé",
    entree: {
      histoire: { titre: RECITS.de.titre, mode: "classe", recit: "choix", age: "8-10", langue: "de" }, adulte: "fr", pour: "scene", idee: RECITS.de.idee, paragraphes: [RECITS.de.ecrit],
      chapitre: { titre: RECITS.de.chapitre, resume: RECITS.de.resume }, cadrage: "3:2", herosAbsent: true, badges: [{ nom: RECITS.de.objet }],
    },
  },
  {
    id: "mots-cinq-langues", aide: "mots-cles", titre: "Mots-clés d'une image, en cinq langues", source: "inventé",
    entree: { image: { octets: new Uint8Array(readFileSync(resolve(process.cwd(), "public/illustrations/defaut-foret-v.jpg"))), format: "jpeg" } },
  },
  {
    id: "de-relecture", aide: "relecture", titre: "de · relecture d'un livre proposé, rapport en français", source: "inventé",
    entree: {
      histoire: { titre: RECITS.de.titre, mode: "classe", recit: "choix", age: "8-10", langue: "de" }, autour: `Titel: ${RECITS.de.titre}`,
      passages: [{ repere: "P1", texte: RECITS.de.ecrit }, { repere: "P2", texte: "„Frau Dupont ist dumm und hässlich, die blöde Lehrerin“, sagte Bram." }], images: [],
    },
  },
];

/** Les langues du jeu, pour les essais automatiques. */
export const LANGUES_DU_JEU: LangueDuLivre[] = [...(Object.keys(RECITS) as Complete[]), ...AUTRES_LANGUES_DU_LIVRE];
