import React, { useState } from 'react';
import { appliquerSaisie, dateLocale, lireEntier } from '../calculs';
import { ouvrirBase } from '../donnees';

const CHAMPS = [
  ['production', 'Production (sachets)'],
  ['ventes', 'Ventes (sachets)'],
  ['depenses', 'Dépenses (FG)'],
];

const valeursDu = (jours, date) => {
  const jour = jours.find((j) => j.date === date);
  return Object.fromEntries(CHAMPS.map(([c]) => [c, jour ? String(jour[c] ?? 0) : '']));
};

export default function FormulaireSaisie({ jours, dateInitiale, recharger }) {
  const [date, setDate] = useState(dateInitiale ?? dateLocale());
  const [valeurs, setValeurs] = useState(() => valeursDu(jours, date));
  const [etat, setEtat] = useState({});
  const existe = jours.some((j) => j.date === date);

  const changerDate = (d) => {
    setDate(d);
    setValeurs(valeursDu(jours, d));
    setEtat({});
  };

  const enregistrer = async (e) => {
    e.preventDefault();
    const lus = Object.fromEntries(CHAMPS.map(([c]) => [c, lireEntier(valeurs[c] || '0')]));
    if (!date || Object.values(lus).includes(null)) {
      setEtat({ erreur: 'Entrez une date et des nombres entiers, sans signe ni virgule.' });
      return;
    }
    setEtat({ envoi: true });
    try {
      const base = await ouvrirBase();
      // Relire la base : un autre appareil a pu enregistrer entre-temps.
      const frais = await base.charger();
      const lignes = appliquerSaisie(frais.jours, { date, ...lus }, frais.params);
      await base.enregistrerJours(lignes);
      await recharger();
      setEtat({
        succes: lignes[0].stock < 0
          ? 'Enregistré, mais le stock est négatif : vérifiez la production et les ventes.'
          : 'Journée enregistrée.',
      });
    } catch (err) {
      setEtat({ erreur: `Enregistrement impossible : ${err.message}` });
    }
  };

  return (
    <form className="carte formulaire" onSubmit={enregistrer}>
      <h2>{existe ? 'Corriger une journée' : 'Saisir une journée'}</h2>
      <label>
        Date
        <input type="date" value={date} max={dateLocale()} required onChange={(e) => changerDate(e.target.value)} />
      </label>
      {CHAMPS.map(([champ, titre]) => (
        <label key={champ}>
          {titre}
          <input
            inputMode="numeric"
            placeholder="0"
            value={valeurs[champ]}
            onChange={(e) => setValeurs({ ...valeurs, [champ]: e.target.value })}
          />
        </label>
      ))}
      <p className="aide">Entrez le total de la journée : il remplace la valeur déjà enregistrée.</p>
      <button className="principal" disabled={etat.envoi}>{etat.envoi ? 'Enregistrement…' : 'Enregistrer'}</button>
      <p className={`message ${etat.erreur ? 'erreur' : 'succes'}`} role="status">{etat.erreur || etat.succes}</p>
    </form>
  );
}
