// test-local.js — spin up an in-process Ganache EVM and run the contract
// against the actual blockchain.js backend module.
const ganache = require('ganache');
const { ethers } = require('ethers');
const fs = require('fs');
const path = require('path');

(async () => {
  const artifactPath = path.join(__dirname, 'artifacts', 'ZenvyLedger.json');
  const { abi, bytecode } = JSON.parse(fs.readFileSync(artifactPath, 'utf8'));

  // Pure-JS EVM, no external RPC needed
  const server = ganache.server({ logging: { quiet: true } });
  await new Promise((res, rej) => server.listen(8545, (err) => (err ? rej(err) : res())));
  console.log('In-process EVM listening on :8545');

  const provider = new ethers.JsonRpcProvider('http://127.0.0.1:8545');
  const accounts = await provider.listAccounts();
  const signer = await provider.getSigner(accounts[0].address);

  // Deploy
  const factory = new ethers.ContractFactory(abi, bytecode, signer);
  const contract = await factory.deploy();
  await contract.waitForDeployment();
  const address = await contract.getAddress();
  console.log('Deployed ZenvyLedger at', address);

  // Write deployment.json and point the backend module at it
  const deployment = { address, abi, rpcUrl: 'http://127.0.0.1:8545' };
  fs.writeFileSync(path.join(__dirname, 'deployment.json'), JSON.stringify(deployment, null, 2));

  // Load the ACTUAL blockchain.js the backend will use and point it at our node
  process.env.ZENVY_DEPLOYMENT = path.join(__dirname, 'deployment.json');
  // Use the first ganache signer's private key
  const testKey = (await server.provider.getInitialAccounts());
  const firstKey = Object.values(testKey)[0].secretKey;
  process.env.PRIVATE_KEY = firstKey;
  process.env.RPC_URL = 'http://127.0.0.1:8545';

  // Clear require cache then load
  const bcPath = path.join(__dirname, 'backend-patch', 'modules', 'blockchain.js');
  delete require.cache[require.resolve(bcPath)];
  const { addBlock, getLedger } = require(bcPath);

  console.log('\n--- Calling addBlock the way order.js/product.js do ---');
  await addBlock('PRODUCT_MINTED',        'Manufacturer listed 50 units of Organic Tea',              'PROD-001', 'Main Factory');
  await addBlock('SUPPLIER_PROCUREMENT',  'Supplier SUP-A procured 10 units of Organic Tea for ₹500', 'PROD-001');
  await addBlock('CUSTOMER_PAID',         'Customer paid ₹750 for 5x Organic Tea. Funds locked.',    'ORD-42');
  await addBlock('ITEM_PACKED',           'Order Status updated to: Packed',                          'ORD-42',  'Warehouse A');
  await addBlock('IN_TRANSIT',            'Order Status updated to: In Transit',                      'ORD-42',  'Highway');
  await addBlock('DELIVERED',             'Order Status updated to: Delivered',                       'ORD-42',  'Customer Address');

  const ledger = await getLedger();
  console.log(`\nLedger (${ledger.length} blocks):`);
  for (const b of ledger) {
    const loc = b.data.location ? ` @${b.data.location}` : '';
    const rel = b.data.relatedId ? ` [${b.data.relatedId}]` : '';
    console.log(`  #${b.index} ${b.data.action} — ${b.data.details}${loc}${rel}`);
  }

  // Integrity check
  let linksOk = true;
  for (let i = 1; i < ledger.length; i++) {
    if (ledger[i].previousHash !== ledger[i - 1].hash) { linksOk = false; break; }
  }

  // Shape check — exactly what frontend App.jsx reads
  const b = ledger[3];
  const shapeOk =
    typeof b.index === 'number' &&
    typeof b.data.action === 'string' &&
    typeof b.data.details === 'string' &&
    typeof b.data.location === 'string' &&
    typeof b.data.relatedId === 'string';

  console.log('\nChain links valid (previousHash === prior.hash):', linksOk ? 'PASS' : 'FAIL');
  console.log('Shape matches frontend expectations:               ', shapeOk ? 'PASS' : 'FAIL');
  console.log('\nSample block as frontend sees it:');
  console.log(JSON.stringify(b, null, 2));

  await server.close();
  process.exit(linksOk && shapeOk ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
