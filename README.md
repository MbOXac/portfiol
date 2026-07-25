# Site Portfolio Développeur Web & Mobile (Maroc)

Site vitrine 100% statique, moderne et responsive conçu avec **Next.js 14 (App Router)**, **TypeScript** et **Tailwind CSS** pour présenter des services de développement Web & Mobile à des entreprises locales au Maroc (BTP, restaurants, cliniques, hôtels, commerces).

---

## 🎨 Direction Design & Identité

- **Palette aux tons marocains** :
  - Écru / Sable en fond (`#FBF9F5`)
  - Encre profonde pour la lisibilité (`#1A1817`)
  - Terracotta / Argile en accent principal (`#C85A32`)
  - Vert Zellige en accent secondaire (`#0D5C46`)
  - Touche Or discrète (`#C5A059`)
- **Section Réalisations** : Fond sombre (`#0C0A09`) pour un contraste visuel puissant.
- **Signature visuelle** : Motif géométrique **Zellige (Étoile à 8 branches)** en composant vectoriel SVG (`ZelligeStar.tsx`).
- **Typographie** :
  - Display / Titres : *Playfair Display* (Serif Italique)
  - Texte principal : *Plus Jakarta Sans*
  - Labels & Chiffres : *JetBrains Mono*

---

## 🚀 Démarrage Rapide

### 1. Installation des dépendances
```bash
npm install
```

### 2. Lancement en mode développement
```bash
npm run dev
```
Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### 3. Build statique (pour Vercel / Netlify)
```bash
npm run build
```
Le projet générera un dossier `out/` contenant le site statique prêt à l'emploi.

---

## 📝 Personnalisation Facile des Contenus

Toutes vos informations personnelles sont regroupées dans le fichier **[`src/config/site.ts`](file:///home/mohammed_pc/Desktop/Portfiol/src/config/site.ts)** :

- [ ] **Nom / Marque personnelle** : Modifier `developer.name`
- [ ] **Numéro WhatsApp** : Modifier `developer.whatsappNumber` (format international sans `+`, ex. `212612345678`)
- [ ] **Adresse Email** : Modifier `developer.email`
- [ ] **Projet 2 — App Touristique** : Ajouter/modifier le lien vers votre démo vidéo ou dépôt GitHub dans la section `projects`

---

## 📦 Structure du Projet

```text
src/
├── app/
│   ├── globals.css          # Variables de couleurs, animations marquee, styles globaux
│   ├── layout.tsx           # Polices Google Fonts, SEO Metadata & OpenGraph
│   └── page.tsx             # Assemblage de la page unique (One-page anchors)
├── components/
│   ├── ZelligeStar.tsx      # Motif géométrique zellige 8 branches
│   ├── Header.tsx           # Navigation fixe & CTA WhatsApp
│   ├── Hero.tsx             # Accroche forte pour pros locaux marocains
│   ├── Marquee.tsx          # Bandeau défilant infini de mots-clés
│   ├── Services.tsx         # 3 blocs numérotés (01 Web, 02 Flutter/Firebase, 03 Maintenance)
│   ├── Projects.tsx         # Grille projets fond sombre (TANKECH & App Touristique + Modal)
│   ├── Contact.tsx          # Générateur de devis WhatsApp direct & Email
│   └── Footer.tsx           # Pied de page & signature
└── config/
    └── site.ts              # Configuration centrale du contenu
```

---

## 🌐 Déploiement sur Vercel (Gratuit)

1. Créez un dépôt sur GitHub et poussez votre code :
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Portfolio Web & Mobile"
   git push origin main
   ```
2. Rendez-vous sur [Vercel.com](https://vercel.com) -> **Import Project**.
3. Vercel détectera automatiquement Next.js. Cliquez sur **Deploy**.
