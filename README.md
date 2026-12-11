# ThéPa

Page d'accueil de cinéma réalisée avec Next.js, React et TypeScript.

## Prérequis

- Node.js 18.18 ou supérieur dans la branche 18, 19.8 ou supérieur dans la branche 19, ou version 20 et supérieure.
- npm.

## Démarrage

```bash
npm ci
npm run dev
```

Le site est disponible sur [http://localhost:3000](http://localhost:3000).

Pour lancer la version de production :

```bash
npm run build
npm start
```

## Structure

- `app/page.tsx` et `app/layout.tsx` : entrée et configuration de l'application.
- `app/components/` : composants de la page, du logo et du pied de page.
- `app/data/` : données affichées pour les films, cinémas et rubriques.
- `app/assets/` : ressources locales, dont le logo.
- `app/globals.css` et `app/styles/` : styles globaux et styles des sections.

## État actuel

- Les films, les cinémas et les contenus sont des données statiques.
- Certaines images sont hébergées par Pathé et nécessitent une connexion Internet.
- Les liens de navigation sont désactivés tant que les pages correspondantes ne sont pas disponibles.
- La recherche et le choix du cinéma fonctionnent localement, sans service de réservation connecté.

## Vérifications

```bash
npm run build
npm run format:check
```

Utilisez `npm run format` pour formater les fichiers de l'application.
