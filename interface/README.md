# AssuranceChain — Interface web

Application **React 19 + Vite 8 + ethers 6** permettant de piloter le contrat `Assurance` déployé sur
Ethereum Sepolia (`0x5813234955eD265645Ffdd129B238fF8d4185590`).

## Démarrage

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de production dans dist/
npm run lint
```

> Prérequis : l'extension **MetaMask** connectée au réseau **Sepolia**, avec le compte admin
> (`0x00F0…b846`) pour accéder au tableau de bord.

## Fonctionnalités

| User Story | Contenu |
|---|---|
| US-08 | Connexion MetaMask (`BrowserProvider`), message « MetaMask non detecte ! » si absent, chargement de `prime`, `getSolde`, `getAssures`, `sinistreDeclenche`, affichage adresse + badge ADMIN |
| US-09 | Tableau de bord admin : 4 cartes statistiques, liste des assurés (état vide, statuts Assuré/Remboursé), fiche contrat, zone « Déclarer Sinistre » avec avertissement d'irréversibilité |
| US-10 | Onglet Utilisateurs : cartes User 1/2/3 (adresse, solde, badge), financement 0,002 ETH depuis l'admin, souscription à la prime, affichage du solde après remboursement |
| US-11 | Toasts succès/erreur/info, spinners par action, bouton **Sync** pour relire l'état on-chain |

## Structure

- `src/App.jsx` — toute l'interface (adresse du contrat, ABI, comptes de démonstration, styles et composants)
- `src/main.jsx`, `src/index.css` — point d'entrée React
- `public/`, `src/assets/` — icônes et ressources statiques
- `vite.config.js`, `tailwind.config.js`, `postcss.config.js`, `eslint.config.js` — configuration

## ⚠️ Notes

- Les clés privées `TEST_USERS` présentes dans `App.jsx` sont les comptes de développement Hardhat
  **publics** : à réserver au testnet / réseau local (voir backlog futur).
- Le contrat est volontairement simple : `declarerSinistre()` rembourse `solde ÷ nombre d'assurés`
  à chaque assuré puis ferme définitivement le contrat.
