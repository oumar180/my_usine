# Gestion d'usine d'eau

Application web pour suivre l'activité d'une usine d'eau en sachets. Chaque jour, on saisit la production, les ventes et les dépenses. L'application calcule le stock et le chiffre d'affaires.

## Fonctions

- Saisie quotidienne de la production, des ventes et des dépenses
- Tableau de bord de la journée
- Calcul automatique du stock, des invendus et du chiffre d'affaires
- Historique et export CSV
- Réglage du prix du sachet et du stock initial

## Lancer l'application

Il faut Node.js.

```bash
git clone https://github.com/oumar180/my_usine.git
cd my_usine/frontend
npm install
npm start
```

L'application s'ouvre sur http://localhost:3000.

## Technique

L'interface est faite avec React. Les données sont enregistrées dans Supabase (PostgreSQL). Le code se trouve dans `frontend/src`, avec un fichier par écran dans `components`.

## Auteur

[oumar180](https://github.com/oumar180)
