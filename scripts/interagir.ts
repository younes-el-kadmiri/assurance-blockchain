import { ethers } from "ethers";
import * as dotenv from "dotenv";
dotenv.config();

const CONTRAT_ADRESSE = "0x5813234955eD265645Ffdd129B238fF8d4185590";

const ABI = [
  "function prime() view returns (uint)",
  "function getSolde() view returns (uint)",
  "function getAssures() view returns (address[])",
  "function souscrire() payable",
  "function declarerSinistre()",
];

async function main() {
  // Connexion au réseau Sepolia
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const wallet = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

  console.log("Admin :", wallet.address);

  // Connecter au contrat
  const contrat = new ethers.Contract(CONTRAT_ADRESSE, ABI, wallet);

  // Voir la prime
  const prime = await contrat.prime();
  console.log("Prime :", ethers.formatEther(prime), "ETH");

  // Voir le solde
  const solde = await contrat.getSolde();
  console.log("Solde contrat :", ethers.formatEther(solde), "ETH");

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