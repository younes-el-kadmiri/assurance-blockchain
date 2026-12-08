# Sprint 1 — Revue de sprint & Rétrospective

- **Sprint :** Sprint 1 (24/11/2026 → 08/12/2026) — 15 jours
- **Objectif :** *« Mettre en place les fondations blockchain et le cœur métier : contrat déployé sur Sepolia, souscription fonctionnelle et testable entre devs. »*
- **Participants :** El Kadmiri Younes (PO), Ayoub Hajjari (SM), Ayoub Benlakhal (DEV1), Othmane Alouane (DEV2), Hammam Atila (DEV3)
- **Incrément livré :** tag [`v0.1.0-sprint1`](../../releases/tag/v0.1.0-sprint1)

---

## 1. Sprint Review — US validées par le PO

| US | Titre | Points | Dev | Testeur croisé | Preuve / démo | Statut |
|---|---|---|---|---|---|---|
| US-01 | Environnement Hardhat + réseau Sepolia | 3 | Ayoub Benlakhal | Othmane Alouane | `hardhat.config.ts` (réseau `sepolia` via `.env`), `npx hardhat compile` → solc 0.8.28 OK, installation reproduite par le testeur | ✅ Validée |
| US-02 | Déploiement du contrat `Assurance` (prime fixe) | 2 | Ayoub Benlakhal | Hammam Atila | Module Ignition `Assurance.ts` (prime `1000000000000000` wei), déploiement Sepolia : tx `0x2af33785…0e10e` (bloc `10472920`), contrat `0x5813234955eD265645Ffdd129B238fF8d4185590`, `prime()` = 0.001 ETH, `admin()` = `0x00F0…b846` | ✅ Validée |
| US-03 | Souscrire en payant la prime | 5 | Othmane Alouane | Ayoub Benlakhal | `souscrire()` : `value = prime` → `estAssure`, `montantPaye`, ajout à `assures`, événement `NouvelAssure` ; `value ≠ prime` → « Montant incorrect » | ✅ Validée |
| US-04 | Consulter assurés et solde | 2 | Othmane Alouane | Hammam Atila | `getAssures()` / `getSolde()` en `view` (sans gas) via `scripts/interagir.ts` | ✅ Validée |
| US-05 | Scripts d'interaction multi-wallets | 3 | Hammam Atila | Ayoub Benlakhal | `souscrire.ts` (prime lue dynamiquement), `multi-souscrire.ts` (3 wallets créés/financés/souscrits), `verifier-soldes.ts` | ✅ Validée |
| US-06 | Règles métier & opérations invalides | 3 | Hammam Atila | Othmane Alouane | Rejets testés : « Deja assure », « Montant incorrect », « Sinistre deja declenche » (re-testé après US-07) | ✅ Validée |

**Story points livrés : 18 / 18** · 6 / 6 US validées · 0 bug critique ouvert.

---

## 2. Démonstration effectuée

1. Compilation locale du contrat (`npx hardhat compile`).
2. Lecture sur Sepolia : `prime()` = `0.001 ETH`, `admin()` = `0x00F0E4243d13AD3775a6A1fc19aAf1071D87b846`, `sinistreDeclenche()` = `false`.
3. Exécution des scripts : `verifier-soldes.ts`, `interagir.ts`, `multi-souscrire.ts`.
4. Vérification des rejets (double souscription, montant incorrect).

---

## 3. Points de discussion

- Le contrat est volontairement laissé **dans son état initial** (aucun assuré, aucun sinistre) pour que la recette du Sprint 2 puisse être rejouée de bout en bout.
- `test/Counter.ts` reste le template Hardhat : les tests automatisés `Assurance` sont ajoutés au backlog futur (le test croisé manuel fait foi pour ce sprint).
- Les scripts contiennent encore quelques caractères mal encodés (accents/emojis) : sans impact fonctionnel, à nettoyer dans le backlog futur.

---

## 4. Rétrospective de sprint

### Ce qui a bien fonctionné (Keep)
- Test croisé systématique : chaque US relue et exécutée par un autre développeur que son auteur.
- Scripts réutilisables (`souscrire.ts`, `interagir.ts`, `multi-souscrire.ts`, `verifier-soldes.ts`) qui ont servi de base aux tests croisés.
- Backlog priorisé et estimé dès le Sprint Planning : 18 points tenus sur 15 jours.

### Ce qui doit être amélioré (Stop)
- Quelques libellés copiés trop vite (montants, accents) → source de BUG-02 au sprint suivant.
- Pas encore de retour visuel dans l'interface (toasts/spinners) : prévu en US-11.

### Idées pour le Sprint 2 (Try)
- Ajouter une interface web complète (MetaMask, dashboard admin, vue utilisateurs) pour démontrer le parcours sans terminal.
- Mettre en place un pipeline CI (compilation Hardhat + build de l'interface).
- Documenter chaque anomalie en issue et la re-tester avant la Sprint Review.

### Actions décidées
| Action | Responsable | Échéance |
|---|---|---|
| Préparer les US-07 à US-12 (contrat sinistre + interface) | PO + équipe | Sprint Planning 09/12 |
| Initialiser l'interface React/Vite dans `interface/` | Othmane Alouane | 13/12 |
| Ajouter captures d'écran et procédure de recette E2E | Ayoub Benlakhal / Hammam Atila | 22/12 |
| Ajouter le workflow CI | Ayoub Benlakhal | 22/12 |

---

**Validation PO :** ✅ Sprint 1 validé le 08/12/2026 — l'objectif de sprint est atteint, l'équipe passe au Sprint 2.
