# Portfolio Développeur Web & Mobile — Ait Allal Mohammed

Site portfolio statique, moderne et responsive conçu avec **Next.js 14 (App Router)**, **TypeScript** et **Tailwind CSS**, présentant les services de développement Web & Mobile et les réalisations en production au Maroc.

---

## Réalisations Présentées

- **TANKECH** — Construction, Rénovation & Services Multi-Techniques ([www.tankech.tech](https://www.tankech.tech))
- **Zaki Tours** — Excursions, Circuits Privés & Voyages au Maroc ([www.zakitours.com](https://www.zakitours.com))

---

## Direction Design & Identité

- **Palette aux tons marocains** :
  - Écru / Sable en fond (`#FBF9F5`)
  - Encre profonde pour la lisibilité (`#1A1817`)
  - Terracotta en accent principal (`#C85A32`)
  - Vert Zellige en accent secondaire (`#0D5C46`)
  - Touche Or discrète (`#C5A059`)
- **Section Réalisations** : Fond sombre (`#0C0A09`) avec prévisualisation de domaine live et études de cas interactives.
- **Typographie** : *Playfair Display*, *Plus Jakarta Sans* et *JetBrains Mono*.

---

## Démarrage Rapide

```bash
npm install
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Build statique (Vercel / Netlify)

```bash
npm run build
```

Le projet génère le dossier statique `out/`.

---

## Structure du Projet

```text
src/
├── app/
│   ├── globals.css          # Styles globaux, grilles architecturales, animations
│   ├── layout.tsx           # Polices Google Fonts, SEO Metadata & OpenGraph
│   └── page.tsx             # Page principale
├── components/
│   ├── ZelligeStar.tsx      # Motif géométrique zellige 8 branches
│   ├── Header.tsx           # Navigation fixe & CTA WhatsApp
│   ├── Hero.tsx             # Présentation exécutive + aperçu live des domaines
│   ├── Marquee.tsx          # Bandeau défilant d'expertises
│   ├── Services.tsx         # 3 offres sur-mesure (Web, Mobile, Accompagnement)
│   ├── Projects.tsx         # Vitrine TANKECH & Zaki Tours + Modale étude de cas
│   ├── Process.tsx          # Méthode de travail en 4 étapes
│   ├── Contact.tsx          # Formulaire de devis WhatsApp & copie email
│   └── Footer.tsx           # Pied de page, liens live & contact direct
└── config/
    └── site.ts              # Configuration centrale des contenus et projets
```
