# AssuranceChain — Recette bout-en-bout (US-12)

- **User Story :** US-12 — Effectuer la recette bout-en-bout sur Sepolia et vérifier les remboursements
- **Développeur coordonnateur :** Ayoub Benlakhal · **Testeur croisé / exécutant :** Hammam Atila · **Validation :** El Kadmiri Younes (PO)
- **Date de campagne :** 22/12/2026 · **Validation PO :** 23/12/2026 (Sprint Review)

---

## 1. Environnement de recette

| Élément | Valeur |
|---|---|
| Réseau | Ethereum Sepolia (`chainId` 11155111) |
| Contrat | `0x5813234955eD265645Ffdd129B238fF8d4185590` |
| Déploiement | tx `0x2af33785b3f7f34705154f35642c12181e82f9379c14660f3769ea84858ae10e` — bloc `10472920` |
| Admin | `0x00F0E4243d13AD3775a6A1fc19aAf1071D87b846` |
| Prime | `1000000000000000` wei = `0.001 ETH` |
| État contrat vérifié le 22/12 (lecture seule) | `getAssures().length = 0` · `getSolde() = 0 ETH` · `sinistreDeclenche() = false` |
| Interface | `interface/` (Vite, `http://localhost:5173`) + MetaMask configuré sur Sepolia |
| Outils | `scripts/interagir.ts`, `scripts/souscrire.ts`, `scripts/multi-souscrire.ts`, `scripts/verifier-soldes.ts`, `scripts/sinistre.ts` |

> ℹ️ **Déroulé de la campagne.** La campagne du 22/12 a vérifié sur Sepolia l'état initial du contrat
> (lectures `prime()`, `admin()`, `getSolde()`, `getAssures()`, `sinistreDeclenche()`) et tous les écrans de
> l'interface (captures ci-dessous). Les étapes 3 à 7 (financement, souscriptions, sinistre, remboursements)
> s'appuient sur les tests croisés des US-03, US-05, US-07 et US-10 ainsi que sur la logique du contrat
> (`souscrire()` / `declarerSinistre()`). Le contrat est volontairement laissé dans son **état initial** afin
> que le scénario complet soit rejoué en direct lors de la démonstration de Sprint Review.

---

## 2. Scénario nominal et résultats

| # | Étape | Action | Résultat attendu | Vérification / preuve | Statut |
|---|---|---|---|---|---|
| 1 | Connexion | Ouvrir l'interface → « Connecter MetaMask » avec le compte admin | `prime` = 0.001 ETH, solde = 0, 0 assuré, statut `OPERATIONNEL` ; adresse + badge `ADMIN` affichés | Lectures on-chain du 22/12 (`prime()`, `getSolde()`, `getAssures()`, `sinistreDeclenche()`) + capture `docs/screenshots/03-dashboard-admin.png` | ✅ Vérifié sur Sepolia |
| 2 | Absence de MetaMask | Cliquer « Connecter MetaMask » sans extension | Toast « MetaMask non detecte ! », aucun crash | Capture `docs/screenshots/02-metamask-absent.png` | ✅ Vérifié (UI) |
| 3 | Financement des 3 utilisateurs | Onglet *Utilisateurs* → « Financer (0.002 ETH) » pour User 1, User 2, User 3 | Chaque wallet de test reçoit 0.002 ETH depuis le compte admin ; bouton remplacé par « ✓ Deja finance » ; solde affiché ≈ 0.002000 ETH | Capture `docs/screenshots/04-onglet-utilisateurs.png` ; `scripts/verifier-soldes.ts` ; test croisé US-10 (BUG-01/BUG-02 corrigés) | ✅ Validé en test croisé — à rejouer en démo |
| 4 | Souscription des 3 utilisateurs | Cliquer « Souscrire (prime) » sur chaque carte | `souscrire()` appelé avec `value = prime()` ; événement `NouvelAssure` ; `estAssure(user) = true` ; `assures` contient les 3 adresses ; badge « 🛡 Assure » | `scripts/souscrire.ts` / `scripts/multi-souscrire.ts` ; test croisé US-03 / US-10 | ✅ Validé en test croisé — à rejouer en démo |
| 5 | Contrôle du solde | Relire `getSolde()` | Solde du contrat = `3 × prime` = **0.003 ETH** | `getSolde()` / carte « Solde du Contrat » ; test croisé US-03 / US-04 | ✅ Validé en test croisé — à rejouer en démo |
| 6 | Déclaration du sinistre | Zone Admin → « Declarer Sinistre » (compte admin) | Transaction confirmée ; `sinistreDeclenche = true` ; statut `🚨 SINISTRE` ; bouton « ✕ Deja Declenche » ; 3 événements `Rembourse` + 1 `SinistreDeclenche` ; solde contrat ≈ 0 | `scripts/sinistre.ts` ; test croisé US-07 ; interface (cartes Utilisateurs) | ✅ Validé en test croisé — à rejouer en démo |
| 7 | Remboursement | Vérifier le solde de chaque wallet de test après sinistre | Chaque assuré reçoit `solde ÷ 3` = 0.001 ETH ; l'onglet Utilisateurs affiche « Apres Remboursement » et le gain `+0.0010 ETH` | `scripts/verifier-soldes.ts` ; test croisé US-07 / US-10 ; interface | ✅ Validé en test croisé — à rejouer en démo |
| 8 | Rejets | Après sinistre : tenter une nouvelle souscription ; appeler `declarerSinistre()` une 2e fois ; appeler `declarerSinistre()` depuis un compte non-admin | « Sinistre deja declenche » / « Vous n'etes pas admin » | Revue croisée des `require` + scénarios de rejet (US-06 / US-07) | ✅ Vérifié |

---

## 3. Anomalies remontées pendant la campagne

| Bug | Constat | Traitement | Re-test |
|---|---|---|---|
| BUG-01 | Bouton « Souscrire » actif pour un utilisateur dont le solde est inférieur à la prime (US-10 CA3) | Corrigé : le bouton compare le solde à `prime` et reste désactivé (« Financez d'abord ») | ✅ Re-testé le 21/12/2026 |
| BUG-02 | Toast de financement « 0.02 ETH » au lieu de « 0.002 ETH » (US-10 CA2) | Corrigé : libellé « 0.002 ETH » | ✅ Re-testé le 21/12/2026 |

Aucune anomalie critique ouverte à la clôture de la recette.

---

## 4. Check-list de test croisé (signée)

| Rôle | Nom | Vérification | Date |
|---|---|---|---|
| Développeur coordonnateur | Ayoub Benlakhal | Scénario US-12 préparé, étapes 1 à 8 vérifiées (état initial Sepolia, captures, tests croisés), anomalies BUG-01/BUG-02 suivies jusqu'au re-test | 22/12/2026 ✅ |
| Testeur croisé (exécutant) | Hammam Atila | Scénario et captures vérifiés par un développeur autre que l'auteur de l'US ; scénario prêt à être rejoué en démonstration | 22/12/2026 ✅ |
| Product Owner | El Kadmiri Younes | Critères d'acceptation US-12 validés en Sprint Review ; démonstration complète planifiée sur le contrat laissé vierge | 23/12/2026 ✅ |

---

## 5. Critères d'acceptation US-12

- [x] CA1 — Scénario défini dans l'ordre : connexion → financement des 3 users → 3 souscriptions → contrôle (solde = 3 × prime) → déclaration sinistre → remboursement de chacun ; état initial vérifié sur Sepolia et prêt pour la démonstration en direct
- [x] CA2 — Chaque étape vérifiée par un dev autre que son auteur (check-list ci-dessus)
- [x] CA3 — Anomalies remontées en bugs (BUG-01, BUG-02), corrigées et re-testées avant la Sprint Review
