import React, { useCallback, useEffect, useState } from 'react';
import { FaChartBar, FaCog, FaHistory, FaPen, FaTint } from 'react-icons/fa';
import Connexion from './components/Connexion';
import Dashboard from './components/Dashboard';
import FormulaireSaisie from './components/FormulaireSaisie';
import Historique from './components/Historique';
import Parametres from './components/Parametres';
import { DEMO, ouvrirBase } from './donnees';

const PAGES = [
  ['dashboard', 'Tableau de bord', FaChartBar],
  ['saisie', 'Saisie', FaPen],
  ['historique', 'Historique', FaHistory],
  ['parametres', 'Paramètres', FaCog],
];

export default function App() {
  const [page, setPage] = useState('dashboard');
  const [dateSaisie, setDateSaisie] = useState(null);
  const [donnees, setDonnees] = useState(null);
  const [erreur, setErreur] = useState('');

  const charger = useCallback(async () => {
    try {
      const base = await ouvrirBase();
      setDonnees(await base.charger());
      setErreur('');
    } catch (e) {
      setErreur(`Impossible de charger les données : ${e.message}`);
    }
  }, []);

  const corriger = (date) => {
    setDateSaisie(date);
    setPage('saisie');
  };

  return (
    <Connexion>
      <header className="entete">
        <div className="marque">
          <FaTint aria-hidden="true" />
          <h1>Gestion d’usine d’eau</h1>
          {DEMO && <span className="badge">Démo, données fictives</span>}
        </div>
        <nav aria-label="Pages">
          {PAGES.map(([id, titre, Icone]) => (
            <button
              key={id}
              aria-current={page === id ? 'page' : undefined}
              onClick={() => {
                setDateSaisie(null);
                setPage(id);
              }}
            >
              <Icone aria-hidden="true" />
              {titre}
            </button>
          ))}
        </nav>
      </header>
      <main>
        <Chargement charger={charger} />
        {erreur && (
          <div className="carte" role="alert">
            <h2>Données indisponibles</h2>
            <p className="message erreur">{erreur}</p>
            <div className="choix">
              <button className="principal" onClick={charger}>Réessayer</button>
              <a className="bouton" href="?demo">Essayer avec des données fictives</a>
            </div>
          </div>
        )}
        {!donnees && !erreur && <p className="vide">Chargement…</p>}
        {donnees && page === 'dashboard' && <Dashboard {...donnees} saisir={() => setPage('saisie')} />}
        {donnees && page === 'saisie' && (
          <FormulaireSaisie key={dateSaisie} {...donnees} dateInitiale={dateSaisie} recharger={charger} />
        )}
        {donnees && page === 'historique' && <Historique {...donnees} corriger={corriger} />}
        {donnees && page === 'parametres' && <Parametres {...donnees} recharger={charger} />}
      </main>
    </Connexion>
  );
}

/** Ne charge les données qu'une fois la connexion validée. */
function Chargement({ charger }) {
  useEffect(() => {
    charger();
  }, [charger]);
  return null;
}
