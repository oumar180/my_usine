# Gestion d'usine d'eau

Application de gestion d'une usine d'eau en sachets : production, ventes, dépenses, stock et bénéfice, jour par jour.

![Tableau de bord avec des données fictives](docs/tableau-de-bord.png)

## Essayer sans base de données

Node.js 22 ou plus récent est nécessaire.

```bash
cd frontend
npm install
npm run demo
```

L'application s'ouvre sur http://localhost:3000 avec des données fictives. Rien n'est enregistré.

## Fonctions

- Saisie d'une journée, et correction d'une journée passée avec recalcul du stock des jours suivants
- Tableau de bord du jour et du mois, graphique de la production et des ventes
- Historique complet et export CSV lisible par Excel
- Connexion par compte, à activer

## Lancer avec la vraie base

```bash
cd frontend
npm install
npm start
```

Les données sont dans Supabase. Pour utiliser un autre projet, copiez `.env.example` en `.env` et remplissez-le.

## Protéger les données

La clé Supabase est visible dans le navigateur, c'est normal. Sans règles d'accès dans la base, n'importe qui peut alors lire ou effacer les données. Pour les réserver aux personnes connectées :

1. Dans Supabase, créez un compte dans *Authentication > Users* et désactivez les inscriptions publiques.
2. Déployez l'application avec `VITE_REQUIRE_LOGIN=1`.
3. Exécutez [`supabase/schema.sql`](supabase/schema.sql) dans *SQL Editor*.

## Développement

`npm test` vérifie les calculs et `npm run build` produit le site dans `frontend/build`. Les règles de calcul sont dans `frontend/src/calculs.js`, l'accès aux données dans `frontend/src/donnees.js`.

## Auteur

Maïmouna Camara
