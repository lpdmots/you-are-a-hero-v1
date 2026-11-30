// Passage 5 — « Il ne reste plus qu'à répartir le travail. Cliquez sur « Attribuer des élèves » et
// sélectionnez ceux qui écriront ce chapitre. Chacun aura alors accès uniquement aux chapitres qui
// lui sont attribués. » La page remonte sur « La forêt de la nuit » ; le menu de « La rivière aux
// reflets » ; quatre élèves cochés, leurs pastilles sur la carte ; puis le temps saute : chaque
// chapitre a ses élèves.
window.SCENES.p5 = (tl, t0) => {
  const id = "p5";
  const U = window.TUTO;
  const T = (t) => t0 + t;
  const m = (mot, n) => T(window.mot(id, mot, n));
  const fin = T(window.dureeDe(id));
  // hors du français, les quatre prénoms sont plus bas dans la liste : elle descend une fois (capture « liste »)
  const liste = window.BOITES.ecrans["90-liste"];
  U.feuille(id, ["avant-menu", "menu", "attribuer", ...(liste ? ["attribuer-bas"] : []), "coche-1", "coche-2", "coche-3", "coche-4", "attribue"]);
  U.reprendre(tl, id, "p4", t0);

  // la page remonte : la deuxième partie en haut de la fenêtre
  const gardien = U.page(tl, id, "plan-gardien", 232, U.boite("pose-gardien", "_fenetre").y, t0);
  const yForet = U.boite("avant-menu", "_fenetre").y; // 618 points en français
  gardien.aller(yForet, T(0.2), 1.0);
  gardien.cacher(T(1.25));
  U.viser(tl, id, { x: 240, y: 30, l: 1180, h: 640 }, 1.25, T(0.2), 1.1);

  // le menu à trois points de la carte, puis « Attribuer des élèves »
  const menu = U.boite("avant-menu", "menu");
  const pMenu = U.point(menu);
  U.aller(tl, id, pMenu, Math.max(m("cliquez") - 0.7, T(1.4)), 0.7);
  const tMenu = Math.max(m("cliquez") + 0.05, T(2.2));
  U.cliquer(tl, id, pMenu, tMenu);
  U.montrer(tl, id, "menu", tMenu + 0.1, 0.15);
  const attribuer = U.boite("menu", "attribuer");
  const pAttribuer = U.point(attribuer, 0.35);
  U.aller(tl, id, pAttribuer, tMenu + 0.3, 0.5, true);
  U.cadre(tl, id, attribuer, Math.max(m("attribuer") - 0.1, tMenu + 0.5), 0.9, 2);
  const tAttribuer = Math.max(m("eleves") + 0.1, tMenu + 1.2);
  U.cliquer(tl, id, pAttribuer, tAttribuer);
  U.montrer(tl, id, "attribuer", tAttribuer + 0.15, 0.3);
  // la carte et le panneau ensemble : les pastilles viendront sur la carte
  // (hors du français, d'un peu plus loin : « Fermer » entier)
  U.viser(tl, id, { x: 540, y: 90, l: 885, h: 640 }, liste ? 1.38 : 1.45, tAttribuer + 0.2, 1.0, 960, liste ? 540 : 560);

  // quatre élèves cochés, l'un après l'autre (chaque coche ajoute une ligne sous l'élève)
  // (la capture les donne dans l'ordre de la liste, sous leurs clés françaises)
  const eleves = Object.keys(U.fichier("attribuer").boites).filter((e) => ["Chloé", "Emma", "Hugo", "Inès"].includes(e));
  const avant = [liste ? "attribuer-bas" : "attribuer", "coche-1", "coche-2", "coche-3"];
  let t = Math.max(m("selectionnez") + 0.1, tAttribuer + 1.2);
  if (liste) {
    const { zone, descente } = liste;
    const z = document.createElement("div");
    z.className = "morceau";
    z.id = `${id}-liste`;
    z.style.cssText = `left:${zone.x}px;top:${zone.y}px;width:${zone.l}px;height:${zone.h}px;overflow:hidden`;
    z.innerHTML = `<img src="${U.fichier("liste").src}" alt="" style="position:absolute;left:0;top:0;width:${zone.l}px;height:${zone.h + descente.y}px;max-width:none">`;
    const feuille = document.getElementById(`${id}-feuille`);
    feuille.insertBefore(z, feuille.querySelector(".clic-app"));
    const tDescend = tAttribuer + 1.0;
    tl.set(`#${z.id}`, { opacity: 1 }, tDescend);
    tl.fromTo(`#${z.id} img`, { y: 0 }, { y: -descente.y, duration: 0.8, ease: "power2.inOut", immediateRender: false }, tDescend);
    U.montrer(tl, id, "attribuer-bas", tDescend + 0.75, 0);
    tl.set(`#${z.id}`, { opacity: 0 }, tDescend + 0.85);
    t = Math.max(t, tDescend + 1.3);
  }
  eleves.forEach((e, i) => {
    const b = U.boite(avant[i], e);
    const p = { x: b.x + 15, y: b.y + b.h / 2 };
    U.aller(tl, id, p, t - 0.5, 0.45, true);
    U.cliquer(tl, id, p, t);
    U.montrer(tl, id, `coche-${i + 1}`, t + 0.1, 0);
    t += 0.75;
  });
  // les pastilles des quatre élèves sur la carte
  const riviere = U.boite("coche-4", "riviere");
  const mesuree = (nom, quoi, enFrancais) => U.fichier(nom).boites[quoi] ?? enFrancais;
  U.cadre(tl, id, mesuree("coche-4", "pastilles", { x: riviere.x + 18, y: riviere.y + 219, l: 158, h: 30 }), t, 1.4, 4);

  // « Fermer »
  const fermer = mesuree("coche-4", "fermer", { x: 1025, y: 746, l: 380, h: 46 });
  const pFermer = U.point(fermer);
  U.aller(tl, id, pFermer, t + 0.3, 0.6, true);
  const tFermer = t + 1.1;
  U.cliquer(tl, id, pFermer, tFermer);
  U.montrer(tl, id, "attribue", tFermer + 0.15, 0.3);
  U.cacherCurseur(tl, id, tFermer + 0.4);
  U.viser(tl, id, { x: 240, y: 30, l: 1180, h: 640 }, 1.25, tFermer + 0.2, 1.0);

  // le temps saute : chaque chapitre a ses élèves ; la page entière, à la même hauteur
  const tous = U.page(tl, id, "tous-attribues", 232, yForet, Math.max(m("chacun") - 0.3, tFermer + 1.0));
  tous.montrer(Math.max(m("chacun") - 0.3, tFermer + 1.0), 0.5);
  // sur « accès uniquement », la page remonte sur la première partie, puis redescend
  const tVoir = Math.max(m("uniquement") - 0.6, tFermer + 1.6);
  U.viser(tl, id, { x: 240, y: 0, l: 1180, h: 810 }, 1.1, tVoir, 1.0);
  tous.aller(U.boite("avant-fete", "_fenetre").y + 2, tVoir, 1.6, "sine.inOut");
};
