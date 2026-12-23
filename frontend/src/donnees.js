import { dateLocale, appliquerSaisie } from './calculs';

// Démo par défaut tant qu'aucune base n'est configurée, ou avec ?demo dans l'adresse.
export const DEMO =
  import.meta.env.VITE_DEMO === '1' ||
  !import.meta.env.VITE_SUPABASE_URL ||
  (typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('demo'));

const DELAI = 12000;

/** Abandonne si la base ne répond pas : l'écran ne doit pas rester bloqué. */
function limiter(promesse) {
  let minuteur;
  const delai = new Promise((_, rejeter) => {
    minuteur = setTimeout(() => rejeter(new Error('la base de données ne répond pas')), DELAI);
  });
  return Promise.race([promesse, delai]).finally(() => clearTimeout(minuteur));
}

const DEFAUT = { stock_initial: 0, prix_sachet: 10 };

const verifier = ({ data, error }) => {
  if (error) throw new Error(error.message);
  return data;
};

/** Accès à la base Supabase. */
async function creerSupabase() {
  const { supabase } = await import('./supabaseClient');
  const lireParametres = async () =>
    verifier(await supabase.from('parametres').select('*').order('id').limit(1))[0];

  return {
    supabase,
    async charger() {
      const [jours, params] = await limiter(
        Promise.all([lireTousLesJours(supabase), lireParametres()])
      );
      return { jours, params: { ...DEFAUT, ...params } };
    },
    async enregistrerJours(lignes) {
      verifier(await supabase.from('jour').upsert(lignes, { onConflict: 'date' }));
    },
    async enregistrerParametres(valeurs) {
      // Modifier la ligne existante : en ajouter une nouvelle serait sans effet.
      const actuel = await lireParametres();
      const table = supabase.from('parametres');
      verifier(await (actuel ? table.update(valeurs).eq('id', actuel.id) : table.insert([valeurs])));
    },
    async reinitialiser() {
      verifier(await supabase.from('jour').delete().not('date', 'is', null));
      const actuel = await lireParametres();
      const table = supabase.from('parametres');
      verifier(await (actuel ? table.update(DEFAUT).eq('id', actuel.id) : table.insert([DEFAUT])));
    },
  };
}

/** Supabase renvoie 1000 lignes au plus par requête. */
async function lireTousLesJours(supabase) {
  const jours = [];
  for (let debut = 0; ; debut += 1000) {
    const page = verifier(
      await supabase.from('jour').select('*').order('date').range(debut, debut + 999)
    );
    jours.push(...page);
    if (page.length < 1000) return jours;
  }
}

/** Données fictives gardées en mémoire, pour essayer sans base. */
function creerDemo() {
  let params = { stock_initial: 500, prix_sachet: 500 };
  let jours = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    if (d.getDay() === 0 && i !== 0) continue; // fermé le dimanche
    const production = 900 + Math.round(220 * Math.sin(i / 3)) + ((i * 37) % 90);
    const ventes = production - 60 + ((i * 53) % 130);
    const ligne = { date: dateLocale(d), production, ventes, depenses: 90000 + ((i * 7919) % 60000) };
    jours.push(appliquerSaisie(jours, ligne, params)[0]);
  }
  return {
    async charger() {
      return { jours: [...jours], params: { ...params } };
    },
    async enregistrerJours(lignes) {
      const dates = new Set(lignes.map((l) => l.date));
      jours = [...jours.filter((j) => !dates.has(j.date)), ...lignes].sort((a, b) =>
        a.date.localeCompare(b.date)
      );
    },
    async enregistrerParametres(valeurs) {
      params = { ...params, ...valeurs };
    },
    async reinitialiser() {
      jours = [];
      params = { ...DEFAUT };
    },
  };
}

let base;
export const ouvrirBase = () => (base ??= DEMO ? Promise.resolve(creerDemo()) : creerSupabase());
