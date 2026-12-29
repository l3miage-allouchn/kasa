# Kasa

Kasa est un site de location d'appartements et de maisons entre particuliers.
Ce dépôt contient le front-end du site, développé avec Next.js, React et TypeScript. Les logements viennent de l'API Kasa.

Projet réalisé dans le cadre de la formation OpenClassrooms.

## Ce que fait le site

- Voir la liste des logements
- Voir un logement en détail : photos, description, équipements, prix et hôte
- Faire défiler les photos dans un carrousel, à la souris ou au clavier
- Ajouter des logements à ses favoris et les retrouver à la prochaine visite
- Se connecter

La messagerie, l'inscription et l'ajout d'un logement ne sont pas encore disponibles.

## Prérequis

- Node.js 24 (à partir de la 24.15) ou 26
- npm
- Le code de l'API Kasa : https://github.com/OpenClassrooms-Student-Center/dev-react-P12

## Installation

### 1. L'API

```bash
git clone https://github.com/OpenClassrooms-Student-Center/dev-react-P12.git backend
cd backend
npm install
```

### 2. Le site

Dans un autre dossier :

```bash
git clone https://github.com/l3miage-allouchn/kasa.git frontend
cd frontend
npm install
cp .env.example .env.local
```

Le fichier `.env.local` contient deux adresses :

| Variable   | Rôle                                        |
| ---------- | ------------------------------------------- |
| `API_URL`  | Adresse de l'API                            |
| `SITE_URL` | Adresse du site, utilisée dans le sitemap   |

## Lancement

Il faut deux terminaux : un pour l'API, un pour le site.

Dans le dossier `backend` :

```bash
PORT=3001 npm start
```

Dans le dossier `frontend` :

```bash
npm run dev
```

Le site s'ouvre sur http://localhost:3000.

### Créer un compte pour se connecter

Les utilisateurs de démonstration n'ont pas de mot de passe. Pour tester la connexion, il faut créer un compte avec l'API :

```bash
curl -X POST http://localhost:3001/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test","email":"votre-email@example.com","password":"votre-mot-de-passe"}'
```

## Commandes utiles

| Commande        | Rôle                                               |
| --------------- | -------------------------------------------------- |
| `npm run dev`   | Lance le site pour travailler dessus               |
| `npm run build` | Prépare la version finale                          |
| `npm start`     | Lance la version finale, après `npm run build`     |
| `npm test`      | Lance les tests du carrousel et des favoris        |
| `npm run lint`  | Vérifie la qualité du code                         |

## Organisation du code

| Dossier       | Contenu                                            |
| ------------- | -------------------------------------------------- |
| `app/`        | Les pages du site                                  |
| `components/` | Les éléments réutilisés : carte, carrousel, menu…  |
| `context/`    | La liste des favoris, partagée dans tout le site   |
| `lib/`        | Les appels à l'API et les types TypeScript         |
| `public/`     | Les images et les logos                            |
