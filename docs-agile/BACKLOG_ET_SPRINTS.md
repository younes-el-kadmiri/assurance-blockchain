# AssuranceChain — Product Backlog Agile (Jira : projet SC)

> Projet : plateforme d'assurance décentralisée sur Ethereum (Sepolia testnet)
> Contrat déployé : `0x5813234955eD265645Ffdd129B238fF8d4185590`
> Durée : 1 mois — **1 Epic, 2 Sprints de 15 jours**
> Équipe (5) : 1 Product Owner (PO) · 1 Scrum Master · 3 Développeurs
> **Règle d'équipe : chaque développeur teste les fonctionnalités développées par un autre** (test croisé, jamais sa propre US)

| Membre | Email | Rôle Jira |
|---|---|---|
| El Kadmiri Younes | elkadmiri.younes1@gmail.com | Product Owner (PO) |
| Ayoub Hajjari | ayoubhajjari59@gmail.com | Scrum Master |
| Ayoub Benlakhal | ayoubbenlakhal0306@gmail.com | DEV1 |
| Othmane Alouane | othm.alouane@gmail.com | DEV2 |
| Hammam Atila | hammaatila@gmail.com | DEV3 |

---

## 1. Rôles et responsabilités

| Rôle | Responsabilité dans ce projet |
|---|---|
| **PO** | Définit et priorise le backlog, rédige les US, valide chaque US en Sprint Review (critères d'acceptation), présente la démo |
| **Scrum Master** | Anime Planning / Daily / Review / Rétrospective, suit le board Jira, lève les obstacles, garantit la Definition of Done |
| **Ayoub Benlakhal / Othmane Alouane / Hammam Atila** | Développent **et testent entre eux** : le testeur d'une US n'est jamais son développeur (rotation ci-dessous) |
| **Dev + Testeur croisé** | L'auteur développe → un autre dev exécute les scénarios → anomalies corrigées → re-test → validation PO |

### Rotation dev / testeur croisé

| | Ayoub Benlakhal | Othmane Alouane | Hammam Atila |
|---|---|---|---|
| **Sprint 1** | Dev : US-01, US-02 · Teste : US-03, US-05 | Dev : US-03, US-04 · Teste : US-01, US-06 | Dev : US-05, US-06 · Teste : US-02, US-04 |
| **Sprint 2** | Dev : US-07, US-12* · Teste : US-09, US-11 | Dev : US-08, US-09 · Teste : US-07, US-10 | Dev : US-10, US-11 · Teste : US-08, US-12 |

\* US-12 est une recette/test bout-en-bout : Ayoub Benlakhal la coordonne, Hammam Atila exécute, validation finale PO.

---

## 2. EPIC unique

### SC-1 — EPIC : Assurance décentralisée sur blockchain Ethereum
**En tant que** compagnie d'assurance / administrateur et assuré,
**je veux** souscrire à une assurance et être remboursé automatiquement en cas de sinistre via un smart contract,
**afin de** garantir transparence, automatisation et confiance sans intermédiaire.

**Critères d'acceptation de l'Epic :**
- [ ] Le smart contract `Assurance` est déployé et vérifiable sur Sepolia
- [ ] Un utilisateur peut souscrire en payant exactement la prime (`souscrire()`)
- [ ] L'admin peut déclencher un sinistre une seule fois, entraînant le remboursement automatique et égalitaire de tous les assurés (`declarerSinistre()`)
- [ ] L'état du contrat (prime, solde, liste des assurés, statut) est visible via l'interface web
- [ ] Chaque fonctionnalité est testée par un dev autre que son auteur et validée par le PO

---

## 3. Product Backlog (ordonné par priorité PO)

| # | US (titre Jira) | Priorité | Points | Sprint | Dev | Testeur croisé | Statut |
|---|---|---|---|---|---|---|---|
| US-01 | Mettre en place l'environnement Hardhat et le réseau Sepolia | Must | 3 | 1 | Ayoub Benlakhal | Othmane Alouane | Terminé |
| US-02 | Déployer le smart contract Assurance avec une prime fixe | Must | 2 | 1 | Ayoub Benlakhal | Hammam Atila | Terminé |
| US-03 | Souscrire à l'assurance en payant la prime | Must | 5 | 1 | Othmane Alouane | Ayoub Benlakhal | Terminé |
| US-04 | Consulter la liste des assurés et le solde du contrat | Must | 2 | 1 | Othmane Alouane | Hammam Atila | Terminé |
| US-05 | Disposer de scripts d'interaction et de test multi-wallets | Should | 3 | 1 | Hammam Atila | Ayoub Benlakhal | Terminé |
| US-06 | Appliquer les règles métier et rejeter les opérations invalides | Must | 3 | 1 | Hammam Atila | Othmane Alouane | Terminé |
| US-07 | Déclencher un sinistre et rembourser automatiquement les assurés | Must | 5 | 2 | Ayoub Benlakhal | Othmane Alouane | Terminé |
| US-08 | Se connecter avec MetaMask et charger les données du contrat | Must | 3 | 2 | Othmane Alouane | Hammam Atila | Terminé |
| US-09 | Visualiser le tableau de bord administrateur | Must | 3 | 2 | Othmane Alouane | Ayoub Benlakhal | Terminé |
| US-10 | Financer et faire souscrire les utilisateurs depuis l'interface | Must | 5 | 2 | Hammam Atila | Othmane Alouane | Terminé |
| US-11 | Recevoir un feedback clair sur chaque action (toasts, chargement, états) | Should | 2 | 2 | Hammam Atila | Ayoub Benlakhal | Terminé |
| US-12 | Effectuer la recette bout-en-bout sur Sepolia et vérifier les remboursements | Must | 3 | 2 | Ayoub Benlakhal | Hammam Atila | Terminé |

**Total : 39 Story Points** — Sprint 1 : 18 pts · Sprint 2 : 21 pts

---

## 4. User Stories détaillées

### SPRINT 1 (Jours 1–15) — Objectif de sprint
> *« Mettre en place les fondations blockchain et le cœur métier : contrat déployé sur Sepolia, souscription fonctionnelle et testable entre devs. »*

#### US-01 — Environnement Hardhat + Sepolia (3 pts, Must, Ayoub Benlakhal / test Othmane Alouane)
**En tant que** développeur, **je veux** un projet Hardhat configuré pour Sepolia, **afin de** déployer et interagir avec le contrat sur un vrai réseau test.
- CA1 : `hardhat.config.ts` définit le réseau `sepolia` (RPC + clé via `.env`, jamais en dur)
- CA2 : la compilation Solidity 0.8.28 réussit (`npx hardhat compile`)
- CA3 : un 2e dev (testeur) peut reproduire l'installation dans son environnement

#### US-02 — Déploiement du contrat avec prime fixe (2 pts, Must, Ayoub Benlakhal / test Hammam Atila)
**En tant qu'** administrateur, **je veux** déployer le contrat `Assurance` avec une prime définie au déploiement, **afin** que le montant soit immuable et connu de tous.
- CA1 : le constructeur reçoit `_prime` (module Ignition : `Assurance.ts`, prime 0,001 ETH) et fixe `admin = msg.sender`, `sinistreDeclenche = false`
- CA2 : après déploiement via Ignition, l'adresse Sepolia est récupérée (`deployed_addresses.json` → `0x5813…5590`)
- CA3 : le testeur vérifie `prime()` et `admin()` sur le contrat déployé

#### US-03 — Souscription à l'assurance (5 pts, Must, Othmane Alouane / test Ayoub Benlakhal)
**En tant qu'** utilisateur, **je veux** souscrire en payant exactement la prime, **afin d'** être enregistré comme assuré et couvert.
- CA1 : `souscrire()` est payable ; si `msg.value != prime` → rejet « Montant incorrect »
- CA2 : en cas de succès, l'adresse est ajoutée à `assures`, `estAssure = true`, `montantPaye` enregistré, événement `NouvelAssure` émis
- CA3 : le solde du contrat augmente exactement de la prime (vérifié par `getSolde()`)

#### US-04 — Consultation assurés et solde (2 pts, Must, Othmane Alouane / test Hammam Atila)
**En tant qu'** administrateur, **je veux** consulter la liste des assurés et le solde du contrat, **afin de** suivre l'activité.
- CA1 : `getAssures()` retourne toutes les adresses inscrites ; `getSolde()` retourne le solde ETH du contrat
- CA2 : la lecture est libre (view, sans transaction ni coût de gas)
- CA3 : le nombre d'assurés affiché correspond au nombre de souscriptions réussies

#### US-05 — Scripts d'interaction multi-wallets (3 pts, Should, Hammam Atila / test Ayoub Benlakhal)
**En tant que** développeur/testeur, **je veux** des scripts (souscrire, multi-souscrire, interagir, verifier-soldes), **afin de** tester le contrat sans interface, avec plusieurs wallets.
- CA1 : `souscrire.ts` paie la prime lue dynamiquement via `prime()` et confirme la transaction
- CA2 : `multi-souscrire.ts` crée et finance 3 wallets puis les fait souscrire
- CA3 : `verifier-soldes.ts` affiche le solde de chaque wallet de test

#### US-06 — Règles métier et opérations invalides (3 pts, Must, Hammam Atila / test Othmane Alouane)
**En tant que** système, **je veux** rejeter toute opération invalide, **afin de** garantir l'intégrité du contrat.
- CA1 : double souscription interdite (« Deja assure »)
- CA2 : souscription après sinistre interdite (« Sinistre deja declenche »)
- CA3 : montant ≠ prime refusé ; chaque rejet est testé par le dev croisé avec un script/scenario dédié

---

### SPRINT 2 (Jours 16–30) — Objectif de sprint
> *« Livrer le remboursement automatique en cas de sinistre et l'interface web complète (MetaMask, dashboard admin, vue utilisateurs), recette PO sur Sepolia. »*

#### US-07 — Déclaration de sinistre et remboursement automatique (5 pts, Must, Ayoub Benlakhal / test Othmane Alouane)
**En tant qu'** administrateur, **je veux** déclencher un sinistre une seule fois, **afin que** tous les assurés soient remboursés automatiquement.
- CA1 : seul l'admin peut appeler `declarerSinistre()` (sinon « Vous n'etes pas admin »)
- CA2 : refus si sinistre déjà déclenché ou si aucun assuré
- CA3 : remboursement = solde du contrat ÷ nombre d'assurés, versé à chacun ; événements `Rembourse` (par assuré) et `SinistreDeclenche` émis
- CA4 : après l'opération, le solde du contrat est ~0 et chaque wallet a reçu son remboursement (vérifié par le testeur Othmane Alouane via `sinistre.ts`)

#### US-08 — Connexion MetaMask (3 pts, Must, Othmane Alouane / test Hammam Atila)
**En tant qu'** utilisateur, **je veux** me connecter avec MetaMask, **afin d'** accéder au tableau de bord de l'application AssuranceChain.
- CA1 : si MetaMask absent → message « MetaMask non detecte ! » ; sinon connexion via `BrowserProvider` + signature
- CA2 : à la connexion, prime, solde, assurés et statut sinistre sont chargés depuis le contrat
- CA3 : l'adresse connectée et le badge ADMIN sont affichés dans l'en-tête

#### US-09 — Tableau de bord administrateur (3 pts, Must, Othmane Alouane / test Ayoub Benlakhal)
**En tant qu'** administrateur, **je veux** visualiser prime, fonds, nombre d'assurés, statut et liste des assurés, **afin de** piloter le contrat.
- CA1 : 4 cartes statistiques (Prime / Solde contrat / Assurés actifs / Statut Opérationnel ou Sinistre)
- CA2 : tableau des assurés (n°, adresse tronquée, prime, statut Assuré/Remboursé) ; état vide explicite si aucun assuré
- CA3 : bouton « Déclarer Sinistre » désactivé si 0 assuré ou déjà déclenché, avec zone d'avertissement « irréversible »

#### US-10 — Financement et souscription depuis l'interface (5 pts, Must, Hammam Atila / test Othmane Alouane)
**En tant qu'** administrateur de démonstration, **je veux** financer les 3 utilisateurs de test (0,002 ETH) puis les faire souscrire depuis l'UI, **afin de** démontrer le parcours complet sans terminal.
- CA1 : carte par utilisateur : adresse, solde actuel, badge Assuré/Non assuré
- CA2 : « Financer » envoie 0,002 ETH depuis le compte admin connecté ; bouton désactivé si déjà financé
- CA3 : « Souscrire » appelle `souscrire()` avec la prime lue du contrat ; désactivé si déjà assuré, si sinistre déclenché ou solde insuffisant
- CA4 : après sinistre, le solde après remboursement et le gain sont affichés par utilisateur

#### US-11 — Feedback utilisateur (2 pts, Should, Hammam Atila / test Ayoub Benlakhal)
**En tant qu'** utilisateur, **je veux** un retour immédiat sur chaque action, **afin de** comprendre l'état de mes transactions.
- CA1 : toasts succès/erreur/info pour connexion, financement, souscription, sinistre, synchronisation
- CA2 : indicateurs de chargement par action (spinner + bouton désactivé pendant la transaction)
- CA3 : bouton « Sync » pour rafraîchir solde, assurés et statut depuis la blockchain

#### US-12 — Recette bout-en-bout Sepolia (3 pts, Must, Ayoub Benlakhal / test Hammam Atila, validation PO)
**En tant que** PO, **je veux** exécuter le scénario complet sur Sepolia, **afin de** valider l'Epic avant la démo finale.
- CA1 : scénario rejoué dans l'ordre : connexion → financement des 3 users → 3 souscriptions → contrôle (solde = 3 × prime) → déclaration sinistre → remboursement de chacun
- CA2 : chaque étape est vérifiée par un dev autre que son auteur (check-list de test croisé signée)
- CA3 : anomalies remontées en bugs dans Jira, corrigées et re-testées avant la Sprint Review

---

## 5. Definition of Ready / Definition of Done

**Ready** : US rédigée au format « En tant que… », critères d'acceptation mesurables, estimée en Story Points, priorisée par le PO, dev **et** testeur croisé désignés.

**Done** (par US) :
1. Code revu et fonctionnalité testée **par un dev différent de l'auteur** (scénarios CA exécutés, preuve : sortie script / tx Sepolia)
2. Anomalies critiques corrigées et re-testées
3. Critères d'acceptation validés par le **PO** en Sprint Review
4. Board Jira à jour (statut, assigné, testeur)

## 6. Cérémonies (sprint de 15 jours)

| Cérémonie | Quand | Qui |
|---|---|---|
| Sprint Planning | Jour 1 / Jour 16 | PO présente les US priorisées, équipe estime et s'engage (18 puis 21 pts) |
| Daily Scrum (15 min) | Chaque jour | 3 devs + SM : fait / en cours / blocage + qui teste quoi |
| Sprint Review | Jour 15 / Jour 30 | Démo PO sur Sepolia, validation des US, déplacement des non-conformes au backlog |
| Rétrospective | Jour 15 / Jour 30 | Améliorations équipe (dont qualité du test croisé) |

## 7. Backlog futur (hors périmètre du mois — backlog produit PO)

- Prime dynamique / plusieurs formules d'assurance, remboursement personnalisé (non égalitaire)
- Tests automatisés du contrat (le `test/Counter.ts` actuel est encore le template Hardhat : à remplacer par des tests `Assurance`)
- Supprimer les clés privées de test codées en dur dans `App.jsx` (`TEST_USERS`) — à réserver à un environnement local uniquement
- Espace assuré en libre-service (actuellement la souscription UI passe par les comptes de test de l'admin)

---
*Généré à partir du code réel du projet (`contracts/Assurance.sol`, `scripts/`, `interface/src/App.jsx`, déploiement Sepolia `0x5813…5590`). Fichier d'import Jira associé : `jira-backlog.csv`.*
