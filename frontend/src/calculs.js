// Règles de calcul de l'usine, sans accès réseau ni affichage.

/** Date locale au format AAAA-MM-JJ (toISOString donnerait la date UTC). */
export function dateLocale(d = new Date()) {
  const deux = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${deux(d.getMonth() + 1)}-${deux(d.getDate())}`;
}

/** Convertit une saisie en entier positif ou nul, ou renvoie null si elle est invalide. */
export function lireEntier(texte) {
  const t = String(texte).trim();
  return /^\d{1,12}$/.test(t) ? Number(t) : null;
}

/**
 * Insère une saisie et recalcule le stock des jours suivants.
 * Renvoie uniquement les lignes à enregistrer.
 */
export function appliquerSaisie(jours, saisie, params) {
  const { date, production, ventes, depenses } = saisie;
  const tries = [...jours].sort((a, b) => a.date.localeCompare(b.date));
  const precedent = tries.filter((j) => j.date < date).at(-1);
  const existant = tries.find((j) => j.date === date);
  // Corriger un ancien jour ne doit pas lui appliquer le prix d'aujourd'hui.
  const prix =
    existant && existant.ventes > 0 && existant.chiffre_affaires > 0
      ? existant.chiffre_affaires / existant.ventes
      : params.prix_sachet;

  let stock = (precedent ? precedent.stock ?? 0 : params.stock_initial) + production - ventes;
  const lignes = [
    {
      date,
      production,
      ventes,
      depenses,
      invendus: production - ventes,
      chiffre_affaires: Math.round(ventes * prix * 100) / 100,
      stock,
    },
  ];
  for (const j of tries.filter((x) => x.date > date)) {
    stock += (j.production ?? 0) - (j.ventes ?? 0);
    if (j.stock !== stock) {
      lignes.push({
        date: j.date,
        production: j.production ?? 0,
        ventes: j.ventes ?? 0,
        depenses: j.depenses ?? 0,
        invendus: j.invendus ?? 0,
        chiffre_affaires: j.chiffre_affaires ?? 0,
        stock,
      });
    }
  }
  return lignes;
}

/** Totaux d'une liste de jours. */
export function totaux(jours) {
  const somme = (champ) => jours.reduce((t, j) => t + (j[champ] ?? 0), 0);
  const ca = somme('chiffre_affaires');
  const depenses = somme('depenses');
  return {
    production: somme('production'),
    ventes: somme('ventes'),
    chiffre_affaires: ca,
    depenses,
    benefice: ca - depenses,
  };
}

const COLONNES = [
  ['Date', 'date'],
  ['Production', 'production'],
  ['Ventes', 'ventes'],
  ['Invendus', 'invendus'],
  ["Chiffre d'affaires", 'chiffre_affaires'],
  ['Dépenses', 'depenses'],
  ['Stock', 'stock'],
];

/** CSV lisible par Excel en français : points-virgules et BOM UTF-8. */
export function versCSV(jours) {
  const cellule = (v) => {
    const t = typeof v === 'number' ? String(v).replace('.', ',') : String(v ?? '');
    return /[";\r\n]/.test(t) ? `"${t.replaceAll('"', '""')}"` : t;
  };
  const lignes = [COLONNES.map(([titre]) => titre), ...jours.map((j) => COLONNES.map(([, c]) => j[c]))];
  return '\uFEFF' + lignes.map((l) => l.map(cellule).join(';')).join('\r\n');
}
