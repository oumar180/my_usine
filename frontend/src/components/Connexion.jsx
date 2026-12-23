import React, { useEffect, useState } from 'react';
import { DEMO, ouvrirBase } from '../donnees';

const ACTIVE = !DEMO && import.meta.env.VITE_REQUIRE_LOGIN === '1';

/** Demande une connexion Supabase quand VITE_REQUIRE_LOGIN vaut 1. */
export default function Connexion({ children }) {
  const [session, setSession] = useState(undefined);
  const [erreur, setErreur] = useState('');

  useEffect(() => {
    if (!ACTIVE) return undefined;
    let arret = () => {};
    let actif = true;
    ouvrirBase().then(({ supabase }) => {
      if (!actif) return;
      const { data } = supabase.auth.onAuthStateChange((_, s) => setSession(s));
      arret = () => data.subscription.unsubscribe();
    });
    return () => {
      actif = false;
      arret();
    };
  }, []);

  if (!ACTIVE || session) return children;
  if (session === undefined) return <p className="vide">Chargement…</p>;

  const connecter = async (e) => {
    e.preventDefault();
    const champs = new FormData(e.currentTarget);
    const { supabase } = await ouvrirBase();
    const { error } = await supabase.auth.signInWithPassword({
      email: champs.get('email'),
      password: champs.get('mdp'),
    });
    setErreur(error ? 'Adresse ou mot de passe incorrect.' : '');
  };

  return (
    <main>
      <form className="carte formulaire" onSubmit={connecter}>
        <h2>Connexion</h2>
        <label>Adresse e-mail<input name="email" type="email" autoComplete="username" required /></label>
        <label>Mot de passe<input name="mdp" type="password" autoComplete="current-password" required /></label>
        <button className="principal">Se connecter</button>
        <p className="message erreur" role="alert">{erreur}</p>
      </form>
    </main>
  );
}
