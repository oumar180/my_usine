# Gestion d'usine d'eau

[![CI](https://github.com/oumar180/my_usine/actions/workflows/ci.yml/badge.svg)](https://github.com/oumar180/my_usine/actions/workflows/ci.yml)

Application web pour suivre l'activité d'une usine d'eau en sachets. Chaque jour, on saisit la production, les ventes et les dépenses. L'application en déduit le stock, le chiffre d'affaires et le bénéfice.

![Tableau de bord avec des données fictives](docs/tableau-de-bord.png)

## À quoi elle répond

- **Combien reste-t-il en stock ?** Le stock se calcule tout seul à partir du dernier jour saisi, même après plusieurs jours sans saisie.
- **La journée est-elle rentable ?** Le tableau de bord affiche le bénéfice du jour et celui du mois.
- **Produit-on au rythme des ventes ?** Un graphique compare les deux sur les 14 derniers jours saisis.
- **Et si je me suis trompé ?** Une journée passée se corrige depuis l'historique, et le stock des jours suivants est recalculé.
- **Comment réutiliser les chiffres ?** L'historique s'exporte en CSV, prêt pour Excel.

L'interface s'adapte au téléphone.

## Essayer

Il faut Node.js 22 ou plus récent. Le mode démo utilise des données fictives, sans base de données, et n'enregistre rien.

```bash
git clone https://github.com/oumar180/my_usine.git
cd my_usine/frontend
npm install
npm run demo
```

L'application est alors sur http://localhost:3000. Sur un site déjà publié, ajoutez `?demo` à l'adresse.

## Calculs

| Valeur | Règle |
|---|---|
| Stock | stock du dernier jour saisi + production − ventes |
| Chiffre d'affaires | ventes × prix du sachet au moment de la saisie |
| Bénéfice net | chiffre d'affaires − dépenses |

Changer le prix du sachet ne modifie pas les journées déjà enregistrées.

## Technique

React et Vite pour l'interface, Supabase (PostgreSQL) pour les données, Vitest pour les tests. Le graphique est dessiné en SVG, sans bibliothèque.

```
frontend/src/
  calculs.js      règles de calcul, sans réseau ni affichage
  donnees.js      accès à Supabase et données de démo
  components/     écrans de l'application
supabase/
  schema.sql      tables et règles d'accès
```

| Commande | Effet |
|---|---|
| `npm run demo` | lance l'application avec des données fictives |
| `npm start` | lance l'application avec la base Supabase |
| `npm test` | vérifie les calculs |
| `npm run build` | produit le site dans `frontend/build` |

Pour utiliser votre propre base, copiez `.env.example` en `.env` et remplissez-le.

## Sécurité des données

La clé Supabase est visible dans le navigateur, c'est normal. Ce sont les règles d'accès de la base qui protègent les données : sans elles, n'importe qui peut les lire ou les effacer. Pour les réserver aux personnes connectées :

1. Dans Supabase, créez un compte dans *Authentication > Users* et désactivez les inscriptions publiques.
2. Déployez l'application avec `VITE_REQUIRE_LOGIN=1`.
3. Exécutez [`supabase/schema.sql`](supabase/schema.sql) dans *SQL Editor*.

## Auteur

[oumar180](https://github.com/oumar180)
