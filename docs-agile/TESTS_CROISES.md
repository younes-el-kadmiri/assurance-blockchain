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

## 3. Definition of Done — vérification

Pour chaque US :

- [x] Code revu et fonctionnalité testée par un développeur différent de l'auteur (scénarios ci-dessus)
- [x] Aucune anomalie critique ouverte à l'issue du Sprint 1
- [x] Critères d'acceptation validés par le PO en Sprint Review
- [x] Suivi à jour : issue GitHub fermée par la PR de l'US, milestone du sprint, revue de sprint archivée
