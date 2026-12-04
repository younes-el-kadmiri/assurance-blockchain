import { ethers } from "ethers";
import * as dotenv from "dotenv";
dotenv.config();

const CONTRAT_ADRESSE = "0x5813234955eD265645Ffdd129B238fF8d4185590";

const ABI = [
  "function prime() view returns (uint)",
  "function souscrire() payable",
  "function getAssures() view returns (address[])",
];

async function main() {
  // Connexion au réseau Sepolia
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const wallet = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

  console.log("Adresse :", wallet.address);

  // Connecter au contrat
  const contrat = new ethers.Contract(CONTRAT_ADRESSE, ABI, wallet);

  // Récupérer la prime
  const prime = await contrat.prime();
  console.log("Prime à payer :", ethers.formatEther(prime), "ETH");

  // Souscrire en payant la prime
  console.log("Souscription en cours...");
  const tx = await contrat.souscrire({ value: prime });
  console.log("Transaction envoyée :", tx.hash);

  // Attendre confirmation
  await tx.wait();
  console.log("✅ Souscription confirmée !");

  // Voir les assurés
  const assures = await contrat.getAssures();
  console.log("Nombre d'assurés :", assures.length);
  console.log("Assurés :", assures);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });