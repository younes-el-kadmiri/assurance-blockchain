import { ethers } from "ethers";
import * as dotenv from "dotenv";
dotenv.config();

const CONTRAT_ADRESSE = "0x5813234955eD265645Ffdd129B238fF8d4185590";

const ABI = [
  "function prime() view returns (uint)",
  "function souscrire() payable",
  "function getAssures() view returns (address[])",
  "function getSolde() view returns (uint)",
];

async function main() {
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);
  const admin = new ethers.Wallet(process.env.SEPOLIA_PRIVATE_KEY!, provider);

  console.log("Admin :", admin.address);

  // Créer 3 wallets de test
  const wallet1 = ethers.Wallet.createRandom().connect(provider);
  const wallet2 = ethers.Wallet.createRandom().connect(provider);
  const wallet3 = ethers.Wallet.createRandom().connect(provider);

  const wallets = [wallet1, wallet2, wallet3];

  console.log("\n📋 Wallets créés :");
  wallets.forEach((w, i) => {
    console.log(`Assuré ${i + 1} : ${w.address}`);
  });

  // Connecter au contrat
  const contrat = new ethers.Contract(CONTRAT_ADRESSE, ABI, admin);
  const prime = await contrat.prime();
  console.log("\nPrime :", ethers.formatEther(prime), "ETH");

  // Envoyer ETH à chaque wallet depuis l'admin
  console.log("\n💸 Envoi ETH aux wallets...");
  for (const wallet of wallets) {
    const tx = await admin.sendTransaction({
      to: wallet.address,
      value: ethers.parseEther("0.012"), // 0.012 ETH pour payer la prime + gas
    });
    await tx.wait();
    console.log(`✅ ETH envoyé à ${wallet.address}`);
  }

  // Chaque wallet souscrit
  console.log("\n📝 Souscription des assurés...");
  for (let i = 0; i < wallets.length; i++) {
    const contratWallet = new ethers.Contract(CONTRAT_ADRESSE, ABI, wallets[i]);
    const tx = await contratWallet.souscrire({ value: prime });
    await tx.wait();
    console.log(`✅ Assuré ${i + 1} souscrit : ${wallets[i].address}`);
  }

  // Voir les assurés
  const assures = await contrat.getAssures();
  console.log("\n👥 Nombre d'assurés :", assures.length);
  assures.forEach((a: string, i: number) => {
    console.log(`  Assuré ${i + 1} : ${a}`);
  });

  // Voir le solde
  const solde = await contrat.getSolde();
  console.log("\n💰 Solde contrat :", ethers.formatEther(solde), "ETH");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });