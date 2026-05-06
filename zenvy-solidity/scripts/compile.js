// scripts/compile.js — compiles ZenvyLedger.sol with solc-js
const solc = require('solc');
const fs = require('fs');
const path = require('path');

const src = fs.readFileSync(
  path.join(__dirname, '..', 'contracts', 'ZenvyLedger.sol'),
  'utf8'
);

const input = {
  language: 'Solidity',
  sources: { 'ZenvyLedger.sol': { content: src } },
  settings: {
    optimizer: { enabled: true, runs: 200 },
    outputSelection: { '*': { '*': ['abi', 'evm.bytecode.object'] } },
  },
};

console.log('Compiling ZenvyLedger.sol...');
const out = JSON.parse(solc.compile(JSON.stringify(input)));

if (out.errors) {
  const fatal = out.errors.filter((e) => e.severity === 'error');
  if (fatal.length) {
    fatal.forEach((e) => console.error(e.formattedMessage));
    process.exit(1);
  }
  // warnings are fine
}

const c = out.contracts['ZenvyLedger.sol'].ZenvyLedger;
const artifactsDir = path.join(__dirname, '..', 'artifacts');
fs.mkdirSync(artifactsDir, { recursive: true });

const artifact = {
  contractName: 'ZenvyLedger',
  abi: c.abi,
  bytecode: '0x' + c.evm.bytecode.object,
};
fs.writeFileSync(
  path.join(artifactsDir, 'ZenvyLedger.json'),
  JSON.stringify(artifact, null, 2)
);

console.log('Compiled. Bytecode:', c.evm.bytecode.object.length / 2, 'bytes');
console.log('Artifact written to artifacts/ZenvyLedger.json');
