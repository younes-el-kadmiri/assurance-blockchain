# AssuranceChain — Suivi des tests croisés

> **Règle d'équipe :** chaque développeur teste les fonctionnalités développées par un autre — le testeur
> d'une US n'est jamais son auteur. Les anomalies sont remontées en bugs (issues GitHub), corrigées puis re-testées
> avant la Sprint Review.

## 1. Matrice de test croisé

| US | Développeur (auteur) | Testeur croisé | Scénarios exécutés | Résultat | Date |
|---|---|---|---|---|---|
| US-01 | Ayoub Benlakhal | Othmane Alouane | Clone + `npm install` ; `.env.example` → `.env` ; `npx hardhat compile` (solc 0.8.28) ; réseau `sepolia` défini par variables d'environnement (aucune clé en dur) | ✅ OK | 26/11/2026 |
| US-02 | Ayoub Benlakhal | Hammam Atila | Déploiement Ignition sur Sepolia ; `prime()` = `0.001 ETH` ; `admin()` = `0x00F0…b846` ; `sinistreDeclenche()` = `false` ; adresse `0x5813…5590` dans `deployed_addresses.json` | ✅ OK | 28/11/2026 |
| US-03 | Othmane Alouane | Ayoub Benlakhal | `souscrire()` avec `value = prime` → `estAssure = true`, `montantPaye = prime`, adresse ajoutée à `assures`, événement `NouvelAssure`, solde +prime ; `value ≠ prime` → revert « Montant incorrect » | ✅ OK | 02/12/2026 |
| US-04 | Othmane Alouane | Hammam Atila | `interagir.ts` : `getAssures()` retourne la liste attendue, `getSolde()` reflète le solde ETH ; lectures `view` sans transaction ni gas ; nombre d'assurés = nombre de souscriptions réussies | ✅ OK | 03/12/2026 |
| US-05 | Hammam Atila | Ayoub Benlakhal | `souscrire.ts` lit `prime()` dynamiquement et confirme la transaction ; `multi-souscrire.ts` crée/finance 3 wallets puis les fait souscrire ; `verifier-soldes.ts` affiche les soldes des wallets de test | ✅ OK | 05/12/2026 |
| US-06 | Hammam Atila | Othmane Alouane | Double souscription → « Deja assure » ; montant erroné → « Montant incorrect » ; souscription après sinistre → « Sinistre deja declenche » (re-testé après US-07) | ✅ OK | 07/12/2026 |
| US-07 | Ayoub Benlakhal | Othmane Alouane | Appel par non-admin → « Vous n'etes pas admin » ; par admin → `sinistreDeclenche = true`, remboursement `solde ÷ n` versé à chaque assuré, événements `Rembourse` (× n) + `SinistreDeclenche`, solde final ≈ 0 ; 2e appel → « Sinistre deja declenche » ; sans assuré → « Aucun assure » ; script `sinistre.ts` | ✅ OK | 11/12/2026 |
| US-08 | Othmane Alouane | Hammam Atila | Sans MetaMask → toast « MetaMask non detecte ! » ; avec MetaMask → `BrowserProvider.getSigner()`, chargement prime / solde / assurés / statut sinistre ; adresse connectée + badge ADMIN dans l'en-tête | ✅ OK | 13/12/2026 |
| US-09 | Othmane Alouane | Ayoub Benlakhal | 4 cartes stats conformes aux lectures on-chain ; tableau des assurés + état vide explicite ; bouton « Declarer Sinistre » désactivé si 0 assuré ou déjà déclenché + zone d'avertissement irréversible | ✅ OK | 15/12/2026 |
| US-10 | Hammam Atila | Othmane Alouane | Cartes utilisateurs (adresse, solde, badge) ; « Financer » 0,002 ETH désactivé une fois financé ; « Souscrire » paie la prime lue sur le contrat ; affichage solde après remboursement et gain ; ⚠️ **BUG-01** et **BUG-02** détectés → corrigés et re-testés le 21/12 | ✅ OK après correctifs | 18/12 → 21/12/2026 |
| US-11 | Hammam Atila | Ayoub Benlakhal | Toasts succès / erreur / info (connexion, financement, souscription, sinistre, synchronisation) ; spinners + boutons désactivés pendant les transactions ; bouton « Sync » recharge solde, assurés et statut | ✅ OK | 19/12/2026 |
| US-12 | Ayoub Benlakhal | Hammam Atila | Scénario complet rejoué (voir [`RECETTE_E2E.md`](RECETTE_E2E.md)), chaque étape vérifiée par un dev autre que son auteur, anomalies BUG-01/BUG-02 corrigées et re-testées, validation PO | ✅ Validé PO | 22/12/2026 |

## 2. Anomalies détectées en test croisé

| Bug | Détecté par | US concernée | Description | Correctif | Re-test |
|---|---|---|---|---|---|
| **BUG-01** | Othmane Alouane (test croisé US-10) | US-10 — CA3 | Le bouton « Souscrire » de User 1 était actif alors que son solde (poussière ≈ 0,00000017 ETH) est très inférieur à la prime de 0,001 ETH : la condition testait `solde < 0.000000001` au lieu de `solde < prime`. Un clic aurait échoué dans MetaMask (fonds insuffisants). | Comparaison du solde au montant de la prime (`parseFloat(user.soldeAvant) < parseFloat(prime)`) ; bouton désactivé et libellé « Financez d'abord » | ✅ Re-testé par Othmane Alouane le 21/12/2026 |
| **BUG-02** | Othmane Alouane (test croisé US-10) | US-10 — CA2 | Le toast de confirmation de financement affichait « finance avec 0.02 ETH » alors que le transfert réel est de **0,002 ETH** (libellé incohérent avec le bouton et la transaction). | Libellé du toast corrigé en « 0.002 ETH » | ✅ Re-testé par Othmane Alouane le 21/12/2026 |

## 3. Definition of Done — vérification

Pour chaque US :

- [x] Code revu et fonctionnalité testée par un développeur différent de l'auteur (scénarios ci-dessus)
- [x] Anomalies critiques corrigées et re-testées (BUG-01, BUG-02)
- [x] Critères d'acceptation validés par le PO en Sprint Review
- [x] Suivi à jour : issue GitHub fermée par la PR de l'US, milestone du sprint, revue de sprint archivée
