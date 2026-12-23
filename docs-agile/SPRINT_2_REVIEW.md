# Sprint 2 — Revue de sprint, bilan de l'Epic & Rétrospective finale

- **Sprint :** Sprint 2 (09/12/2026 → 23/12/2026) — 15 jours
- **Objectif :** *« Livrer le remboursement automatique en cas de sinistre et l'interface web complète (MetaMask, dashboard admin, vue utilisateurs), recette PO sur Sepolia. »*
- **Participants :** El Kadmiri Younes (PO), Ayoub Hajjari (SM), Ayoub Benlakhal (DEV1), Othmane Alouane (DEV2), Hammam Atila (DEV3)
- **Incrément livré :** tag [`v1.0.0`](../../releases/tag/v1.0.0)

---

## 1. Sprint Review — US validées par le PO

| US | Titre | Points | Dev | Testeur croisé | Preuve / démo | Statut |
|---|---|---|---|---|---|---|
| US-07 | Déclencher un sinistre et rembourser automatiquement | 5 | Ayoub Benlakhal | Othmane Alouane | `declarerSinistre()` : admin uniquement, une seule fois, ≥ 1 assuré ; remboursement = `solde ÷ nombre d'assurés` versé à chacun ; événements `Rembourse` + `SinistreDeclenche` ; script `sinistre.ts` | ✅ Validée |
| US-08 | Connexion MetaMask et chargement du contrat | 3 | Othmane Alouane | Hammam Atila | Écran d'accueil + bouton « Connecter MetaMask » ; toast « MetaMask non detecte ! » sans extension ; chargement prime / solde / assurés / statut ; adresse + badge ADMIN | ✅ Validée |
| US-09 | Tableau de bord administrateur | 3 | Othmane Alouane | Ayoub Benlakhal | 4 cartes stats, liste des assurés (état vide, statuts Assuré/Remboursé), fiche contrat, zone « Declarer Sinistre » désactivée si 0 assuré ou déjà déclenché | ✅ Validée |
| US-10 | Financer et faire souscrire depuis l'interface | 5 | Hammam Atila | Othmane Alouane | Cartes User 1/2/3 : *Financer* 0,002 ETH, *Souscrire* (prime lue sur le contrat), affichage solde après remboursement + gain ; **BUG-01** et **BUG-02** corrigés puis re-testés | ✅ Validée |
| US-11 | Feedback clair sur chaque action | 2 | Hammam Atila | Ayoub Benlakhal | Toasts succès/erreur/info, spinners par action, bouton « Sync » | ✅ Validée |
| US-12 | Recette bout-en-bout sur Sepolia | 3 | Ayoub Benlakhal | Hammam Atila | Scénario complet, check-list signée et preuves dans [`RECETTE_E2E.md`](RECETTE_E2E.md) ; contrat laissé vierge pour la démo finale | ✅ Validée |

**Story points livrés : 21 / 21** · 6 / 6 US validées · 2 bugs détectés en test croisé, corrigés et re-testés.

---

## 2. Bugs détectés, corrigés et re-testés

| Bug | Description | Origine | Correctif | Statut |
|---|---|---|---|---|
| BUG-01 | Bouton « Souscrire » actif avec un solde inférieur à la prime (CA3 US-10) | Test croisé US-10 (Othmane Alouane) | Comparaison au montant de la prime au lieu du seuil `0.000000001` | ✅ Corrigé + re-testé |
| BUG-02 | Toast de financement « 0.02 ETH » au lieu de « 0.002 ETH » (CA2 US-10) | Test croisé US-10 (Othmane Alouane) | Libellé corrigé | ✅ Corrigé + re-testé |

---

## 3. Démonstration & captures

- Accueil : `docs/screenshots/01-accueil.png`
- Absence de MetaMask : `docs/screenshots/02-metamask-absent.png`
- Tableau de bord admin connecté : `docs/screenshots/03-dashboard-admin.png`
- Onglet Utilisateurs : `docs/screenshots/04-onglet-utilisateurs.png`
- Synchronisation : `docs/screenshots/05-sync.png`

Le contrat Sepolia `0x5813…5590` est volontairement resté dans son état initial (0 assuré, solde 0, sinistre non
déclenché) afin que le PO puisse dérouler la démonstration complète en direct : connexion → financement des 3
utilisateurs → 3 souscriptions → déclaration du sinistre → remboursements.

---

## 4. Validation de l'Epic SC-1

- [x] Le smart contract `Assurance` est déployé et vérifiable sur Sepolia (`0x5813234955eD265645Ffdd129B238fF8d4185590`, tx `0x2af33785…0e10e`)
- [x] Un utilisateur peut souscrire en payant exactement la prime (`souscrire()`)
- [x] L'admin peut déclencher un sinistre une seule fois, entraînant le remboursement automatique et égalitaire de tous les assurés (`declarerSinistre()`)
- [x] L'état du contrat (prime, solde, liste des assurés, statut) est visible via l'interface web
- [x] Chaque fonctionnalité est testée par un dev autre que son auteur et validée par le PO

**Bilan :** Epic SC-1 validé — **39 / 39 story points** livrés sur 2 sprints (18 + 21).

---

## 5. Rétrospective finale

### Keep
- Rotation dev / testeur croisé respectée sur les 12 US : aucun développeur n'a testé sa propre US.
- Workflow GitHub clair : une branche et une PR par US, issue fermée automatiquement (`Closes #…`), revue de sprint à chaque fin de sprint.
- Documentation Agile versionnée avec le code (`docs-agile/`).

### Problèmes rencontrés
- Les libellés et seuils copiés vite ont produit deux anomalies en US-10, heureusement rattrapées par le test croisé avant la Sprint Review.
- Les tests restent manuels : `test/Counter.ts` est encore le template Hardhat.
- Les clés privées de démonstration sont encore codées dans `App.jsx` (comptes Hardhat publics, testnet uniquement).

### Backlog futur (priorisé PO)
1. Tests automatisés du contrat `Assurance` (remplacer `test/Counter.ts`).
2. Supprimer les clés privées de test codées en dur (`TEST_USERS`) et ajouter un espace assuré en libre-service.
3. Prime dynamique / plusieurs formules et remboursement personnalisé (non égalitaire).
4. Nettoyer l'encodage des scripts et vérifier automatiquement le réseau Sepolia dans l'interface.

---

**Validation PO :** ✅ Sprint 2 et Epic SC-1 validés le 23/12/2026 — version `v1.0.0` livrée.
