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

## Connexion et inscription

Configurer et démarrer l'API avec ses migrations, par exemple sur le port 3001
(le site utilise le port 3000). Par défaut le site contacte
`http://localhost:3001` côté serveur ; définir `THEPA_API_URL` dans
`.env.local` pour utiliser une autre adresse, puis redémarrer Next.js.
La page `/connexion` permet de créer un compte, de se connecter et de se
déconnecter. Le jeton est conservé dans un cookie HTTP-only.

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
- Les liens de navigation sont désactivés tant que les pages correspondantes ne sont pas disponibles, à l'exception de l'accès au compte.
- La recherche et le choix du cinéma fonctionnent localement, sans service de réservation connecté.

## Vérifications

```bash
npm run build
npm run format:check
```

Utilisez `npm run format` pour formater les fichiers de l'application.
