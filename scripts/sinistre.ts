import { ethers } from "ethers";
import * as dotenv from "dotenv";
dotenv.config();

const CONTRAT_ADRESSE = "0x5813234955eD265645Ffdd129B238fF8d4185590";

const ABI = [
  "function declarerSinistre()",
  "function getSolde() view returns (uint)",
  "function getAssures() view returns (address[])",
  "function sinistreDeclenche() view returns (bool)",
];

async function main() {
  // Connexion au réseau Sepolia
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const wallet = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

  console.log("Admin :", wallet.address);

  // Connecter au contrat
  const contrat = new ethers.Contract(CONTRAT_ADRESSE, ABI, wallet);

  // Vérifier le solde avant
  const soldAvant = await contrat.getSolde();
  console.log("Solde avant sinistre :", ethers.formatEther(soldAvant), "ETH");

  // Voir les assurés
  const assures = await contrat.getAssures();
  console.log("Assurés à rembourser :", assures.length);

  // Déclarer le sinistre
  console.log("Déclaration du sinistre en cours...");
  const tx = await contrat.declarerSinistre();
  console.log("Transaction envoyée :", tx.hash);

  // Attendre confirmation
  await tx.wait();
  console.log("✅ Sinistre déclaré !");

  // Vérifier le solde après
  const soldeApres = await contrat.getSolde();
  console.log("Solde après sinistre :", ethers.formatEther(soldeApres), "ETH");
  console.log("✅ Tous les assurés ont été remboursés !");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });