# Zenvy — Solidity Ledger

Real on-chain replacement for the old Java SHA-256 HTTP service. Your frontend and backend stay almost untouched — only `backend/src/modules/blockchain.js` changes.

## Architecture

```
frontend (React)
   │
   ▼
backend (Express, Mongo)
   │   modules/blockchain.js  ← only file that changes
   ▼
ZenvyLedger.sol  (on a local EVM: Hardhat / Anvil / Ganache)
```

No separate blockchain service process. No port 8080. Your backend talks to the contract directly via ethers.

## What's in this folder

```
zenvy-solidity/
├── contracts/ZenvyLedger.sol       the smart contract
├── scripts/
│   ├── compile.js                  solc-js compile → artifacts/ZenvyLedger.json
│   └── deploy.js                   ethers deploy → deployment.json
├── backend-patch/modules/blockchain.js    drop-in replacement for backend/src/modules/blockchain.js
├── test-local.js                   in-process end-to-end test (ganache)
├── hardhat.config.js               only used for `npx hardhat node`
├── package.json
└── README.md (this file)
```

## First-time setup

```bash
cd zenvy-solidity
npm install
npm run compile           # writes artifacts/ZenvyLedger.json
```

## Running day-to-day (two terminals)

### Terminal 1 — local EVM

Pick whichever you have installed. All three work on port 8545 by default.

```bash
npx hardhat node           # easiest
# or: anvil                # foundry
# or: npx ganache           # pure-JS
```

### Terminal 2 — deploy contract, then start Zenvy

```bash
npm run deploy             # writes deployment.json
cp deployment.json ../backend/deployment.json
cd ../backend && npm run dev
```

That's it. The frontend hits `/api/ledger` exactly like before.

## Migrating your existing backend (one-time)

1. Install ethers in the backend:
   ```bash
   cd backend && npm install ethers@6
   ```
2. Replace `backend/src/modules/blockchain.js` with `zenvy-solidity/backend-patch/modules/blockchain.js`.
3. Copy `deployment.json` into `backend/` (or set `ZENVY_DEPLOYMENT=/abs/path/deployment.json`).
4. Optional — delete `blockchain-java/` and remove `axios` if nothing else uses it.

You do **not** need to touch `order.js`, `product.js`, `app.js`, `db.js`, or any frontend code. The function signatures of `addBlock(action, details, relatedId, location)` and `getLedger()` are identical, and `getLedger()` returns the same `{ index, data: { action, details, relatedId, location }, ... }` shape the frontend already reads.

## Environment variables the backend understands

| Var                 | Default                             | Purpose                       |
|---------------------|-------------------------------------|-------------------------------|
| `RPC_URL`           | `http://127.0.0.1:8545`             | Local EVM RPC                 |
| `PRIVATE_KEY`       | Hardhat account #0                  | Signer for tx                 |
| `ZENVY_DEPLOYMENT`  | auto-detected                       | Path to `deployment.json`     |

## Contract surface

```solidity
addBlock(action, details, relatedId, location) → bytes32 hash
getChain() → Block[]
getChainLength() → uint256
getBlock(uint256 i) → Block
event BlockAdded(uint256 indexed index, bytes32 hash, string action, string relatedId)
```

Each `Block` holds `{index, timestamp, action, details, relatedId, location, previousHash, hash}`. Hash is `sha256(abi.encodePacked(...))` over the other fields — same hashing primitive the Java version used, just on-chain and tamper-proof.

## Deploying to a testnet (later)

Point `RPC_URL` and `PRIVATE_KEY` at Sepolia/Polygon Amoy, run `npm run deploy`, copy the new `deployment.json` into `backend/`. Nothing else changes.

## Gotchas

- **Chain resets.** A fresh Hardhat node starts with an empty chain. Redeploy (`npm run deploy`) every time you restart the node, and copy the new `deployment.json` across.
- **Mongo is still the source of truth** for products/orders/users. The ledger is audit-only, same as it was with Java.
- **Gas.** On local chains it's free. On a real network, every `addBlock` costs gas — batch where it makes sense.
