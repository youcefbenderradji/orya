# ORYA

Site vitrine React, TypeScript et Tailwind CSS pour les six brumes parfumées ORYA. Chaque page existe en français et en arabe. Le français est servi à la racine, l’arabe sous `/ar/`.

| Page | Français | Arabe |
| --- | --- | --- |
| Accueil | `/` | `/ar/` |
| La Collection | `/collection/` | `/ar/collection/` |
| Notre Univers | `/univers/` | `/ar/univers/` |
| Contact | `/contact/` | `/ar/contact/` |
| Plan du site | `/plan/` | `/ar/plan/` |

## Développement

Node.js 22 ou version LTS plus récente.

```sh
npm ci
npm run dev
```

La version livrée dans `dist/` contient une page HTML prérendue par adresse. Pour la vérifier, exécutez `npm run preview`. Déployez le contenu de `dist/` à la racine du domaine. L’hébergement doit servir le fichier `index.html` de chaque dossier.

## Mise en ligne et référencement

Dès que le domaine public est connu, définissez `ORYA_SITE_URL` et relancez le build. Cette valeur correspond à l’URL publique du site. Elle peut inclure le chemin du dépôt pour GitHub Pages.

PowerShell :

```powershell
$env:ORYA_SITE_URL = 'https://votre-domaine.dz'
npm run build
```

Bash :

```sh
ORYA_SITE_URL=https://votre-domaine.dz npm run build
```

Le build crée `dist/sitemap.xml`, ajoute son URL à `robots.txt` et renseigne les URL canoniques, les liens de langue et les visuels de partage. Sans cette variable, le plan du site reste accessible aux visiteurs à `/plan/` et `/ar/plan/`.

## Contenu

Les originaux fournis pour ORYA sont utilisés pour les six flacons, le logo, les deux photos éditoriales et le visuel des coffrets. Les coordonnées et les descriptions figurent dans `content.ts`. Les titres, les descriptions SEO et les URL des pages figurent dans `routes.ts`. Les deux contacts WhatsApp sont disponibles sur la page Contact.

Toutes les sections sont accessibles par defilement sur la page d'accueil. Les pages distinctes figurent dans le plan du site.

### GitHub Pages

Le workflow `.github/workflows/pages.yml` construit et publie le site à chaque push sur `main`. Dans les paramètres du dépôt, ouvrez **Pages**, puis choisissez **GitHub Actions** comme source. Le workflow utilise l’URL retournée par GitHub Pages pour la navigation, les URL canoniques et le sitemap.