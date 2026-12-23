import React, { useState } from 'react';
import { lireEntier } from '../calculs';
import { ouvrirBase } from '../donnees';
import ConfirmModal from './ConfirmModal';

export default function Parametres({ params, recharger }) {
  const [stock, setStock] = useState(String(params.stock_initial));
  const [prix, setPrix] = useState(String(params.prix_sachet));
  const [etat, setEtat] = useState({});
  const [confirmer, setConfirmer] = useState(false);

  const executer = async (action, succes) => {
    try {
      await action(await ouvrirBase());
      await recharger();
      setEtat({ succes });
    } catch (e) {
      setEtat({ erreur: `Opération impossible : ${e.message}` });
    }
  };

  const enregistrer = (e) => {
    e.preventDefault();
    const stock_initial = lireEntier(stock);
    const prix_sachet = lireEntier(prix);
    if (stock_initial === null || prix_sachet === null) {
      setEtat({ erreur: 'Entrez des nombres entiers positifs.' });
      return;
    }
    executer((b) => b.enregistrerParametres({ stock_initial, prix_sachet }), 'Paramètres enregistrés.');
  };

  const effacer = () => {
    setConfirmer(false);
    executer(async (b) => {
      await b.reinitialiser();
      setStock('0');
      setPrix('10');
    }, 'Toutes les données ont été effacées.');
  };

  return (
    <>
      <form className="carte formulaire" onSubmit={enregistrer}>
        <h2>Paramètres</h2>
        <label>
          Prix d’un sachet (FG)
          <input inputMode="numeric" value={prix} onChange={(e) => setPrix(e.target.value)} />
        </label>
        <p className="aide">Le nouveau prix s’applique aux prochaines ventes, pas aux journées déjà saisies.</p>
        <label>
          Stock initial (sachets)
          <input inputMode="numeric" value={stock} onChange={(e) => setStock(e.target.value)} />
        </label>
        <p className="aide">Stock présent avant la toute première journée saisie. Les journées déjà enregistrées ne changent pas.</p>
        <button className="principal">Enregistrer</button>
        <p className={`message ${etat.erreur ? 'erreur' : 'succes'}`} role="status">{etat.erreur || etat.succes}</p>
      </form>
      <section className="carte formulaire">
        <h2>Effacer les données</h2>
        <p className="aide">Exportez d’abord l’historique en CSV si vous voulez en garder une copie.</p>
        <button className="danger" onClick={() => setConfirmer(true)}>Tout effacer</button>
      </section>
      <ConfirmModal open={confirmer} onConfirm={effacer} onCancel={() => setConfirmer(false)} />
    </>
  );
}
