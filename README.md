# AssuranceChain — Assurance décentralisée sur Ethereum (Sepolia)

[![CI](https://github.com/younes-el-kadmiri/assurance-blockchain/actions/workflows/ci.yml/badge.svg)](https://github.com/younes-el-kadmiri/assurance-blockchain/actions/workflows/ci.yml)
![Solidity](https://img.shields.io/badge/Solidity-0.8.28-363636?logo=solidity)
![Hardhat](https://img.shields.io/badge/Hardhat-3.x-fff100?logo=hardhat&logoColor=black)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=black)
![Vite](https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white)
![Réseau](https://img.shields.io/badge/Réseau-Sepolia%20testnet-3c3c3d?logo=ethereum)

> Plateforme d'assurance décentralisée : les assurés paient une prime à un smart contract et sont
> remboursés **automatiquement et équitablement** lorsqu'un sinistre est déclaré par l'administrateur —
> sans intermédiaire, avec un historique vérifiable on-chain.

Projet réalisé en mode agile par une équipe de 5 (1 Epic, 2 sprints de 15 jours — 39 story points).
Le suivi est fait directement sur GitHub : [issues](https://github.com/younes-el-kadmiri/assurance-blockchain/issues?q=is%3Aissue),
[milestones](https://github.com/younes-el-kadmiri/assurance-blockchain/milestones),
[pull requests](https://github.com/younes-el-kadmiri/assurance-blockchain/pulls?q=is%3Apr) et [releases](https://github.com/younes-el-kadmiri/assurance-blockchain/releases).

---

## 📸 Aperçu de l'application

| Écran d'accueil | Tableau de bord administrateur |
|---|---|
| ![Accueil](docs/screenshots/01-accueil.png) | ![Dashboard admin](docs/screenshots/03-dashboard-admin.png) |

| Onglet Utilisateurs | Feedback après synchronisation |
|---|---|
| ![Utilisateurs](docs/screenshots/04-onglet-utilisateurs.png) | ![Sync](docs/screenshots/05-sync.png) |

---

## ⛓️ Contrat déployé (Sepolia)

| | |
|---|---|
| **Réseau** | Ethereum Sepolia (`chainId` 11155111) |
| **Adresse** | [`0x5813234955eD265645Ffdd129B238fF8d4185590`](https://sepolia.etherscan.io/address/0x5813234955eD265645Ffdd129B238fF8d4185590) |
| **Transaction de déploiement** | [`0x2af33785…0e10e`](https://sepolia.etherscan.io/tx/0x2af33785b3f7f34705154f35642c12181e82f9379c14660f3769ea84858ae10e) (bloc `10472920`) |
| **Admin** | `0x00F0E4243d13AD3775a6A1fc19aAf1071D87b846` |
| **Prime** | `0.001 ETH` (`1000000000000000` wei) |
| **État initial** | 0 assuré · solde 0 ETH · sinistre non déclenché |

Le module Ignition [`ignition/modules/Assurance.ts`](ignition/modules/Assurance.ts) déploie le contrat avec
la prime paramétrée à `1000000000000000n` wei. Le déploiement est tracé dans
[`ignition/deployments/chain-11155111/`](ignition/deployments/chain-11155111/) (`deployed_addresses.json`, `journal.jsonl`).

---

## 👥 Équipe & rôles

| Membre | Rôle | Responsabilités |
|---|---|---|
| **El Kadmiri Younes** | Product Owner (PO) | Définit et priorise le backlog, rédige les US, valide chaque US en Sprint Review, présente la démo |
| **Ayoub Hajjari** | Scrum Master | Anime Planning / Daily / Review / Rétrospective, suit le board, lève les obstacles, garantit la DoD |
| **Ayoub Benlakhal** | DEV1 | Développement + test croisé |
| **Othmane Alouane** | DEV2 | Développement + test croisé |
| **Hammam Atila** | DEV3 | Développement + test croisé |

**Règle d'équipe :** chaque développeur teste les fonctionnalités développées par un autre — le testeur d'une US
n'est jamais son auteur (rotation complète ci-dessous).

### Rotation développeur / testeur croisé

| | Ayoub Benlakhal | Othmane Alouane | Hammam Atila |
|---|---|---|---|
| **Sprint 1** | Dev : US-01, US-02 · Teste : US-03, US-05 | Dev : US-03, US-04 · Teste : US-01, US-06 | Dev : US-05, US-06 · Teste : US-02, US-04 |
| **Sprint 2** | Dev : US-07, US-12 · Teste : US-09, US-11 | Dev : US-08, US-09 · Teste : US-07, US-10 | Dev : US-10, US-11 · Teste : US-08, US-12 |

---

## 🏃 Organisation Agile

- **Epic SC-1** : *Assurance décentralisée sur blockchain Ethereum* — 39 story points
- **Sprint 1 (24/11 → 08/12/2026)** : fondations blockchain, contrat déployé sur Sepolia, souscription, règles métier — **18 pts**
- **Sprint 2 (09/12 → 23/12/2026)** : remboursement automatique, interface React complète, recette bout-en-bout — **21 pts**
- **Cérémonies** : Sprint Planning, Daily Scrum (15 min), Sprint Review, Rétrospective
- **Workflow GitHub** : une branche par US (`feature/US-xx-…`) ou correctif (`fix/BUG-xx-…`), une Pull Request par US
  avec `Closes #<issue>`, test croisé documenté dans la PR, revue puis fusion dans `main` et fermeture automatique de l'issue.

### Backlog & livraison

| # | User Story | Priorité | Points | Sprint | Dev | Testeur croisé | Statut |
|---|---|---|---|---|---|---|---|
| US-01 | Mettre en place l'environnement Hardhat et le réseau Sepolia | Must | 3 | 1 | Ayoub Benlakhal | Othmane Alouane | ✅ Terminé |
| US-02 | Déployer le smart contract Assurance avec une prime fixe | Must | 2 | 1 | Ayoub Benlakhal | Hammam Atila | ✅ Terminé |
| US-03 | Souscrire à l'assurance en payant la prime | Must | 5 | 1 | Othmane Alouane | Ayoub Benlakhal | ✅ Terminé |
| US-04 | Consulter la liste des assurés et le solde du contrat | Must | 2 | 1 | Othmane Alouane | Hammam Atila | ✅ Terminé |
| US-05 | Disposer de scripts d'interaction et de test multi-wallets | Should | 3 | 1 | Hammam Atila | Ayoub Benlakhal | ✅ Terminé |
| US-06 | Appliquer les règles métier et rejeter les opérations invalides | Must | 3 | 1 | Hammam Atila | Othmane Alouane | ✅ Terminé |
| US-07 | Déclencher un sinistre et rembourser automatiquement les assurés | Must | 5 | 2 | Ayoub Benlakhal | Othmane Alouane | ✅ Terminé |
| US-08 | Se connecter avec MetaMask et charger les données du contrat | Must | 3 | 2 | Othmane Alouane | Hammam Atila | ✅ Terminé |
| US-09 | Visualiser le tableau de bord administrateur | Must | 3 | 2 | Othmane Alouane | Ayoub Benlakhal | ✅ Terminé |
| US-10 | Financer et faire souscrire les utilisateurs depuis l'interface | Must | 5 | 2 | Hammam Atila | Othmane Alouane | ✅ Terminé |
| US-11 | Recevoir un feedback clair sur chaque action (toasts, chargement, états) | Should | 2 | 2 | Hammam Atila | Ayoub Benlakhal | ✅ Terminé |
| US-12 | Effectuer la recette bout-en-bout sur Sepolia et vérifier les remboursements | Must | 3 | 2 | Ayoub Benlakhal | Hammam Atila | ✅ Terminé |

**Total : 39 / 39 story points livrés.**

| Version | Contenu | Lien |
|---|---|---|
| `v0.1.0-sprint1` | Contrat `Assurance` déployé, souscription, vues, règles métier, scripts multi-wallets | [Release Sprint 1](https://github.com/younes-el-kadmiri/assurance-blockchain/releases/tag/v0.1.0-sprint1) |
| `v1.0.0` | Remboursement automatique, interface React (MetaMask, dashboard admin, vue utilisateurs, feedbacks), recette | [Release Sprint 2](https://github.com/younes-el-kadmiri/assurance-blockchain/releases/tag/v1.0.0) |
| `v1.0.1` | Correctif CI : `hardhat.config.ts` déclare Sepolia avec `configVariable(...)` → compilation possible sans `.env`, pipeline GitHub Actions au vert | [Release v1.0.1](https://github.com/younes-el-kadmiri/assurance-blockchain/releases/tag/v1.0.1) |

### Suivi Agile sur GitHub

| Élément | Contenu |
|---|---|
| [Issues](https://github.com/younes-el-kadmiri/assurance-blockchain/issues?q=is%3Aissue) | Epic #1, User Stories #2 à #13 (critères d'acceptation, dev, testeur croisé, sprint, points), bugs BUG-01 #14 et BUG-02 #15, correctif CI #32 |
| [Milestones](https://github.com/younes-el-kadmiri/assurance-blockchain/milestones) | **Sprint 1 — Fondations blockchain** (6 US, 18 pts) · **Sprint 2 — Interface web & recette** (6 US, 21 pts, 2 bugs, correctif CI) |
| [Pull requests](https://github.com/younes-el-kadmiri/assurance-blockchain/pulls?q=is%3Apr) | Une branche et une PR par US, correctif ou documentation ; test croisé documenté et `Closes #<issue>` |
| [Releases](https://github.com/younes-el-kadmiri/assurance-blockchain/releases) | `v0.1.0-sprint1` (fin du Sprint 1), `v1.0.0` (Epic SC-1 livré), `v1.0.1` (correctif CI) |

---

## 🏗️ Architecture

```
assurance-blockchain/
├── contracts/
│   └── Assurance.sol                  # Smart contract (Solidity 0.8.28)
├── ignition/
│   ├── modules/Assurance.ts           # Module de déploiement (prime = 0,001 ETH)
│   └── deployments/chain-11155111/    # Déploiement Sepolia (adresses + journal)
├── scripts/                           # Scripts CLI (ethers.js + dotenv)
│   ├── interagir.ts                   # Lecture admin / prime / solde / assurés
│   ├── souscrire.ts                   # Souscription avec un wallet
│   ├── multi-souscrire.ts             # 3 wallets créés/financés puis souscription
│   ├── verifier-soldes.ts             # Soldes des wallets de test
│   └── sinistre.ts                    # Déclenchement du sinistre par l'admin
├── test/
│   └── Counter.ts                     # Template Hardhat (tests Assurance = backlog futur)
├── interface/                         # Application React 19 + Vite 8 + ethers 6
│   ├── src/App.jsx                    # UI complète (accueil, dashboard, utilisateurs)
│   └── public/, src/assets/, ...      # Config Vite / Tailwind / ESLint
├── docs/screenshots/                  # Captures de l'application
├── .github/workflows/ci.yml           # CI : compilation Hardhat + build interface
├── hardhat.config.ts                  # Hardhat 3 : profils Solidity, réseaux Sepolia / hardhatMainnet
└── package.json
```

---

## ⚙️ Fonctionnement

### Smart contract `Assurance`

| Élément | Rôle |
|---|---|
| `admin` | Adresse du déployeur — seule autorisée à déclencher un sinistre |
| `prime` | Montant immuable fixé au déploiement (`0.001 ETH`) |
| `sinistreDeclenche` | Passe à `true` après déclaration (le contrat est alors fermé) |
| `souscrire()` *(payable)* | Exige `msg.value == prime`, refuse une double souscription et toute souscription après sinistre ; enregistre l'assuré (`assures`, `estAssure`, `montantPaye`) et émet `NouvelAssure` |
| `declarerSinistre()` | Réservé à l'admin, une seule fois, avec au moins un assuré ; calcule `remboursement = solde ÷ nombre d'assurés`, envoie ce montant à **chaque** assuré et émet `Rembourse` puis `SinistreDeclenche` |
| `getAssures()` / `getSolde()` | Lectures gratuites (view) : liste des assurés et solde du contrat |

### Parcours utilisateur dans l'interface

1. **Connexion** — MetaMask requis (sinon message « MetaMask non detecte ! ») ; l'app charge `prime`, `getSolde`,
   `getAssures`, `sinistreDeclenche` et affiche l'adresse connectée avec le badge **ADMIN**.
2. **Tableau de bord Admin** — 4 indicateurs (Prime, Solde du contrat, Assurés actifs, Statut), liste des assurés,
   fiche contrat, zone sensible « Déclarer Sinistre » (désactivée si 0 assuré ou déjà déclenché).
3. **Onglet Utilisateurs** — 3 cartes de test : *Financer* (0,002 ETH depuis le compte admin), *Souscrire*
   (paie la prime lue sur le contrat), puis affichage du solde **après remboursement** et du gain.
4. **Feedback** — toasts succès / erreur / info, spinners par action, bouton **Sync** pour relire l'état on-chain.

---

## 🚀 Installation & lancement

**Prérequis :** Node.js ≥ 22, npm, MetaMask (pour l'interface).

```bash
git clone https://github.com/younes-el-kadmiri/assurance-blockchain.git
cd assurance-blockchain
```

### 1. Contrats (racine)

```bash
npm install
cp .env.example .env        # renseigner SEPOLIA_RPC_URL et SEPOLIA_PRIVATE_KEY (compte admin)
npx hardhat compile
```

Déploiement sur Sepolia (via Ignition) :

```bash
npx hardhat ignition deploy --network sepolia ignition/modules/Assurance.ts
```

Scripts d'interaction (lisent `.env`) :

```bash
npx hardhat run scripts/interagir.ts
npx hardhat run scripts/souscrire.ts
npx hardhat run scripts/multi-souscrire.ts
npx hardhat run scripts/verifier-soldes.ts
npx hardhat run scripts/sinistre.ts
```

### 2. Interface web

```bash
cd interface
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans interface/dist
```

L'interface cible le contrat Sepolia `0x5813234955eD265645Ffdd129B238fF8d4185590` et nécessite MetaMask sur le
réseau **Sepolia** avec le compte admin (`0x00F0…b846`) pour se connecter.

### 3. Intégration continue

Le workflow [`.github/workflows/ci.yml`](.github/workflows/ci.yml) compile le contrat (`npx hardhat compile`) et
construit l'interface (`npm run build`) à chaque push et pull request sur `main`.

---

## 🧪 Tests & recette

- **Tests croisés** : chaque US a été testée par un développeur autre que son auteur — les scénarios et résultats
  sont décrits dans les issues correspondantes et dans les Pull Requests (section « Test croisé »).
- **Anomalies détectées en test croisé et corrigées** (Sprint 2) :
  - **BUG-01** ([#14](https://github.com/younes-el-kadmiri/assurance-blockchain/issues/14), corrigé par [#28](https://github.com/younes-el-kadmiri/assurance-blockchain/pull/28)) —
    le bouton *Souscrire* de l'onglet Utilisateurs restait actif avec un solde inférieur à la prime
    (comparaison à `0.000000001` ETH au lieu de `prime`) → désormais désactivé tant que `solde < prime` (CA3 US-10).
  - **BUG-02** ([#15](https://github.com/younes-el-kadmiri/assurance-blockchain/issues/15), corrigé par [#29](https://github.com/younes-el-kadmiri/assurance-blockchain/pull/29)) —
    le toast de financement annonçait « 0.02 ETH » au lieu de « 0.002 ETH » → libellé corrigé (CA2 US-10).
- **Recette bout-en-bout** : état initial du contrat Sepolia vérifié en lecture seule et parcours de l'interface
  capturé dans `docs/screenshots/` ; le contrat est laissé dans son état initial (0 assuré, sinistre non déclenché)
  pour permettre la démonstration complète (connexion → financement → souscriptions → sinistre → remboursements).
- **Tests automatisés du contrat** : le fichier `test/Counter.ts` est encore le template Hardhat ; l'écriture de
  tests `Assurance` fait partie du backlog futur (voir ci-dessous).

---

## 🔐 Sécurité & limites

- Projet **pédagogique sur testnet Sepolia** — aucun fonds réel.
- Le fichier `.env` (clé privée de l'admin) n'est **jamais** versionné ; seul `.env.example` est fourni.
- `interface/src/App.jsx` contient les clés privées de 3 comptes de démonstration : ce sont les comptes de
  développement Hardhat publics (`0x59c6…`, `0x5de4…`, `0x7c85…`), utilisables **uniquement sur testnet**.
- `declarerSinistre()` est **irréversible** : le contrat reste définitivement fermé (aucune nouvelle souscription),
  et le remboursement est égalitaire (`solde ÷ nombre d'assurés`) — les règles sont volontairement simples.
- L'administrateur est le seul décideur du sinistre (pas de gouvernance décentralisée à ce stade).

### Backlog futur (hors périmètre du mois)

- Prime dynamique / plusieurs formules d'assurance et remboursement personnalisé
- Tests automatisés du contrat `Assurance` (remplacer `test/Counter.ts`)
- Supprimer les clés privées de test codées en dur dans `App.jsx` (`TEST_USERS`)
- Espace assuré en libre-service (la souscription passe actuellement par les comptes de test de l'admin)
- Vérification/affichage automatique du réseau Sepolia et gestion des changements de compte MetaMask

---

## 📄 Licence

ISC — voir `package.json`.
