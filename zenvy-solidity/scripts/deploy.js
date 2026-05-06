// scripts/deploy.js — deploy ZenvyLedger to a local EVM node (Hardhat/Anvil/Ganache)
const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

const RPC_URL = process.env.RPC_URL || 'http://127.0.0.1:8545';
// Default Hardhat account #0 private key. Fine for local dev.
const PRIVATE_KEY =
  process.env.PRIVATE_KEY ||
  '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';

async function main() {
  const artifactPath = path.join(__dirname, '..', 'artifacts', 'ZenvyLedger.json');
  if (!fs.existsSync(artifactPath)) {
    console.error('artifacts/ZenvyLedger.json not found. Run `npm run compile` first.');
    process.exit(1);
  }
  const { abi, bytecode } = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

  console.log('Connecting to', RPC_URL);
  const provider = new ethers.JsonRpcProvider(RPC_URL);
  const wallet = new ethers.Wallet(PRIVATE_KEY, provider);
  console.log('Deployer:', wallet.address);

  const factory = new ethers.ContractFactory(abi, bytecode, wallet);
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();

  console.log('ZenvyLedger deployed at:', address);

  // Write deployment info where the backend can read it
  const deployment = { address, abi, rpcUrl: RPC_URL };
  const outPath = path.join(__dirname, '..', 'deployment.json');
  fs.writeFileSync(outPath, JSON.stringify(deployment, null, 2));
  console.log('Wrote', outPath);
  console.log('\nNext: copy deployment.json into your backend/ folder, or set');
  console.log('  ZENVY_DEPLOYMENT=', outPath);
  console.log('when starting the backend.');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
