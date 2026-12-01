import { Fragment } from "react";

/** Une adresse trop longue pour sa ligne se coupe avant une barre, jamais au milieu d'un mot que l'élève tape. */
export const AdresseACouper = ({ adresse }: { adresse: string }) =>
  adresse.split("/").map((morceau, i) => (
    <Fragment key={i}>
      {i ? <wbr /> : null}
      {i ? `/${morceau}` : morceau}
    </Fragment>
  ));
