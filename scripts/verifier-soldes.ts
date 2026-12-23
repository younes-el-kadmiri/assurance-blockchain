import { ethers } from "ethers";
import * as dotenv from "dotenv";
dotenv.config();

const TEST_USERS = [
  { nom: "User 1", cle: "0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d" },
  { nom: "User 2", cle: "0x5de4111afa1a4b94908f83103eb1f1706367c2e68ca870fc3fb9a804cdab365a" },
  { nom: "User 3", cle: "0x7c852118294e51e653712a81e05800f419141751be58f605c371e15141b007a6" },
];

async function main() {
  const provider = new ethers.JsonRpcProvider(process.env.SEPOLIA_RPC_URL);

  for (const u of TEST_USERS) {
    const wallet = new ethers.Wallet(u.cle, provider);
    const solde = await provider.getBalance(wallet.address);
    console.log(`${u.nom} : ${wallet.address}`);
    console.log(`   Solde : ${ethers.formatEther(solde)} ETH`);
  }
}

main().catch(console.error);