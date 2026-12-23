import React from 'react';
import { dateLocale, totaux } from '../calculs';
import { fg, jourLong, n } from '../format';
import Graphique from './Graphique';

const Chiffre = ({ titre, valeur, detail }) => (
  <div className="chiffre">
    <dt>{titre}</dt>
    <dd>{valeur}{detail && <small>{detail}</small>}</dd>
  </div>
);

export default function Dashboard({ jours, params, saisir }) {
  const aujourdhui = dateLocale();
  const jour = jours.find((j) => j.date === aujourdhui);
  const passes = jours.filter((j) => j.date <= aujourdhui);
  const stock = passes.at(-1)?.stock ?? params.stock_initial;
  const mois = totaux(passes.filter((j) => j.date.startsWith(aujourdhui.slice(0, 7))));
  const benefice = (jour?.chiffre_affaires ?? 0) - (jour?.depenses ?? 0);

  return (
    <>
      <section className="carte">
        <h2>Aujourd’hui <span>{jourLong(aujourdhui)}</span></h2>
        {!jour && (
          <div className="rappel">
            <p>Rien n’est encore saisi pour aujourd’hui.</p>
            <button className="principal" onClick={saisir}>Saisir la journée</button>
          </div>
        )}
        <dl className="chiffres">
          <Chiffre titre="Stock actuel" valeur={n(stock)} detail="sachets" />
          {jour && (
            <>
              <Chiffre titre="Production" valeur={n(jour.production)} detail="sachets" />
              <Chiffre titre="Ventes" valeur={n(jour.ventes)} detail="sachets" />
              <Chiffre titre="Chiffre d’affaires" valeur={fg(jour.chiffre_affaires)} />
              <Chiffre titre="Dépenses" valeur={fg(jour.depenses)} />
              <Chiffre titre="Bénéfice net" valeur={fg(benefice)} />
            </>
          )}
        </dl>
      </section>
      {passes.length > 0 && (
        <section className="carte">
          <h2>Production et ventes <span>14 derniers jours saisis, en sachets</span></h2>
          <Graphique jours={passes.slice(-14)} />
        </section>
      )}
      <section className="carte">
        <h2>Ce mois-ci</h2>
        <dl className="chiffres">
          <Chiffre titre="Chiffre d’affaires" valeur={fg(mois.chiffre_affaires)} />
          <Chiffre titre="Dépenses" valeur={fg(mois.depenses)} />
          <Chiffre titre="Bénéfice net" valeur={fg(mois.benefice)} />
        </dl>
      </section>
    </>
  );
}
