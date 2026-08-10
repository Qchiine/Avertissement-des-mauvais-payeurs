# ⚠️ Avertissement des Mauvais Payeurs

> Application web de gestion des impayés et d'envoi d'avertissements — React 19 + TypeScript + Vite.

🇫🇷 **Français** · 🇬🇧 **English** *(see below)*

---

## 🇫🇷 Français

### 📌 Description

**Avertissement des mauvais payeurs** est une application web dédiée à la **gestion des impayés** et à l'**envoi d'avertissements** aux clients en souffrance de paiement. Pensée pour les entreprises, les freelances ou les services de recouvrement, elle permet de :

- Centraliser la liste des **mauvais payeurs** et leurs dettes
- Suivre l'**historique des relances** envoyées
- Générer des **lettres d'avertissement** à différentes étapes (1ʳᵉ relance, mise en demeure, etc.)
- Visualiser des **statistiques** sur le taux de recouvrement
- Piloter l'ensemble via une **interface d'administration** moderne

L'interface est construite avec **React 19** et **Ant Design 5**, offrant une UX professionnelle et accessible.

### ✨ Fonctionnalités

- 📋 Tableau de bord des mauvais payeurs
- 📨 Génération d'avertissements (1ʳᵉ relance, 2ᵉ relance, mise en demeure)
- 🕓 Historique complet des relances par payeur
- 💰 Suivi des montants dus et des paiements partiels
- 📊 Statistiques de recouvrement (taux, délais moyens, top payeurs)
- 🔍 Recherche et filtres avancés
- 👥 Gestion des rôles (administrateur, agent de recouvrement)
- 📤 Export des données (CSV / PDF — selon implémentation)
- 🎨 Interface moderne avec **Ant Design 5**
- ⚡ Build ultra-rapide avec **Vite 7**
- 🛡️ Typage strict via **TypeScript 5.8**
- 📱 Design responsive (desktop, tablette)

### 🛠️ Stack technique

| Couche | Technologies |
|---|---|
| Framework | React 19 |
| Langage | TypeScript 5.8 |
| Build | Vite 7 |
| UI | Ant Design 5, @ant-design/icons |
| Linting | ESLint 9, typescript-eslint |
| Routing | (à compléter — React Router probable) |
| Mocks | Dossier `src/mocks/` pour données de test |

### 📁 Structure du projet

```
Avertissement-des-mauvais-payeurs/
├── public/                        # Assets statiques
├── src/
│   ├── components/                # Composants UI réutilisables
│   │   ├── layout/
│   │   ├── tables/
│   │   └── forms/
│   ├── pages/                     # Pages de l'application
│   │   ├── Dashboard.tsx
│   │   ├── Payeurs.tsx
│   │   ├── Avertissements.tsx
│   │   └── ...
│   ├── mocks/                     # Données de test
│   ├── assets/                    # Images, fonts
│   ├── App.tsx                    # Composant racine
│   ├── main.tsx                   # Point d'entrée
│   ├── App.css                    # Styles globaux
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── eslint.config.js
```

### 🚀 Installation

```bash
# 1. Cloner le dépôt
git clone https://github.com/Qchiine/Avertissement-des-mauvais-payeurs.git
cd Avertissement-des-mauvais-payeurs

# 2. Installer les dépendances
npm install

# 3. Démarrer en mode développement
npm run dev

# 4. Construire pour la production
npm run build

# 5. Prévisualiser le build
npm run preview

# 6. Linter
npm run lint
```

### 👩‍💻 Auteure

**Chaimaa Qchiine** · [@Qchiine](https://github.com/Qchiine) · EMSI Marrakech

---

## 🇬🇧 English

### 📌 Description

**Avertissement des mauvais payeurs** (Bad Payer Warning) is a web application dedicated to **overdue payment management** and **sending warnings** to clients behind on their payments. Designed for businesses, freelancers, or collection agencies, it enables you to:

- Centralize the list of **bad payers** and their debts
- Track the **history of reminders** sent
- Generate **warning letters** at different stages (1st reminder, formal notice, etc.)
- Visualize **statistics** on collection rate
- Manage everything via a modern **admin interface**

The interface is built with **React 19** and **Ant Design 5**, providing a professional and accessible UX.

### ✨ Features

- 📋 Bad payer dashboard
- 📨 Warning generation (1st reminder, 2nd reminder, formal notice)
- 🕓 Complete reminder history per payer
- 💰 Tracking of amounts due and partial payments
- 📊 Collection statistics (rate, average delays, top payers)
- 🔍 Advanced search and filters
- 👥 Role management (admin, collection agent)
- 📤 Data export (CSV / PDF — depending on implementation)
- 🎨 Modern interface with **Ant Design 5**
- ⚡ Ultra-fast build with **Vite 7**
- 🛡️ Strict typing via **TypeScript 5.8**
- 📱 Responsive design (desktop, tablet)

### 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Framework | React 19 |
| Language | TypeScript 5.8 |
| Build | Vite 7 |
| UI | Ant Design 5, @ant-design/icons |
| Linting | ESLint 9, typescript-eslint |
| Routing | (to be completed — React Router likely) |
| Mocks | `src/mocks/` directory for test data |

### 📁 Project Structure

```
Avertissement-des-mauvais-payeurs/
├── public/                        # Static assets
├── src/
│   ├── components/                # Reusable UI components
│   │   ├── layout/
│   │   ├── tables/
│   │   └── forms/
│   ├── pages/                     # Application pages
│   │   ├── Dashboard.tsx
│   │   ├── Payeurs.tsx
│   │   ├── Avertissements.tsx
│   │   └── ...
│   ├── mocks/                     # Test data
│   ├── assets/                    # Images, fonts
│   ├── App.tsx                    # Root component
│   ├── main.tsx                   # Entry point
│   ├── App.css                    # Global styles
│   └── vite-env.d.ts
├── index.html
├── package.json
├── tsconfig.json
├── tsconfig.app.json
├── tsconfig.node.json
├── vite.config.ts
└── eslint.config.js
```

### 🚀 Installation

```bash
# 1. Clone the repository
git clone https://github.com/Qchiine/Avertissement-des-mauvais-payeurs.git
cd Avertissement-des-mauvais-payeurs

# 2. Install dependencies
npm install

# 3. Start in development mode
npm run dev

# 4. Build for production
npm run build

# 5. Preview the build
npm run preview

# 6. Lint
npm run lint
```

### 👩‍💻 Author

**Chaimaa Qchiine** · [@Qchiine](https://github.com/Qchiine) · EMSI Marrakech
