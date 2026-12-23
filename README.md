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

Il faut Node.js 22 ou plus récent. Par défaut, l'application s'ouvre avec des données fictives : aucune base n'est nécessaire et rien n'est enregistré.

```bash
git clone https://github.com/oumar180/my_usine.git
cd my_usine/frontend
npm install
npm start
```

L'application est alors sur http://localhost:3000.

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
| `npm start` | lance l'application, avec des données fictives si aucune base n'est configurée |
| `npm test` | vérifie les calculs |
| `npm run build` | produit le site dans `frontend/build` |

## Utiliser une vraie base

1. Créez un projet Supabase, puis un compte dans *Authentication > Users*. Désactivez les inscriptions publiques.
2. Exécutez [`supabase/schema.sql`](supabase/schema.sql) dans *SQL Editor*. Il crée les tables et réserve l'accès aux personnes connectées.
3. Copiez `frontend/.env.example` en `frontend/.env`, remplissez l'adresse et la clé publique, et mettez `VITE_REQUIRE_LOGIN=1`.

La clé publique de Supabase est visible dans le navigateur, c'est normal. Ce sont les règles d'accès créées à l'étape 2 qui protègent les données.

## Auteur

[oumar180](https://github.com/oumar180)
