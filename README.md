# Deploy Two Tokens — Hardhat 3 + TypeScript

Two OpenZeppelin v5 smart contracts (**ERC-20** and **Non-Transferable ERC-721 Soulbound NFT**) built, tested, and deployed to the **Ethereum Sepolia** testnet using **Hardhat 3**, **TypeScript**, **Mocha**, **Chai**, **ethers.js**, and **pnpm**.

---

## Deployed Contracts & IPFS Metadata (Ethereum Sepolia)

| Asset / Contract | Standard | Address / Identifier | Notes |
| :--- | :--- | :--- | :--- |
| **Deployer & Holder** | EOA Wallet | `0x334C070Be7275430c93DE5cC9Af4383135B3385f` | Holds `100.0 VCHR` and `SkillBadge #0` |
| **VoucherToken (`VCHR`)** | ERC-20 (`Ownable`) | `0x7b7C7aA2e39847AE532E13E1Dad66e2E232d2083` | Owner-only `mint(to, amount)` (`18` decimals) |
| **SkillBadge (`SKILL`)** | ERC-721 (`ERC721URIStorage`, `Ownable`) | `0x9f7b296A87740CbE9332d9a26F3086CDD46dAE31` | Non-transferable (Soulbound); reverts with `NonTransferableBadge()` on transfer |
| **Badge Metadata JSON** | IPFS (`skill-badge.json`) | `ipfs://bafkreib34l7hjyjpsn7nttqwqgd4754jy7iyywp6kth5ig6bticoso6hby` | Pinned publicly on IPFS via Pinata (`tokenURI(0)`) |

---

## Project Structure

```text
Deploy2Tokens/
├── contracts/
│   ├── VoucherToken.sol        # ERC-20 token with owner-restricted mint()
│   └── SkillBadge.sol          # Non-transferable ERC-721 badge with IPFS tokenURI
├── test/
│   ├── VoucherToken.test.ts    # Unit & access-control tests for VoucherToken
│   └── SkillBadge.test.ts      # Minting, tokenURI, and Soulbound revert tests
├── scripts/
│   └── deployAndDemo.ts        # Deploys both contracts to Sepolia, mints, and tests failed transfer
├── skill-badge.json            # ERC-721 metadata JSON pinned to IPFS
├── hardhat.config.ts           # Hardhat 3 & Sepolia RPC configuration
└── package.json
```

---

## Setup & Local Testing

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Compile contracts:**
   ```bash
   pnpm hardhat compile
   ```

3. **Run unit tests (Mocha + Chai):**
   ```bash
   pnpm hardhat test
   ```

---

## Sepolia Deployment & Demo Script

1. **Configure Sepolia credentials** (via `.env` ignored by Git or Hardhat keystore):
   * `SEPOLIA_RPC_URL` (e.g., `https://publicnode.com`)
   * `SEPOLIA_PRIVATE_KEY` (dedicated Sepolia testnet wallet private key)

2. **Deploy, mint, and verify Soulbound transfer restriction on Sepolia:**
   ```bash
   pnpm hardhat run scripts/deployAndDemo.ts
   ```
   The script deploys `VoucherToken` and `SkillBadge`, mints `100 VCHR` and `SkillBadge #0` (linked to the IPFS `tokenURI`), logs on-chain balances, and verifies that calling `transferFrom` on `SkillBadge #0` reverts with `NonTransferableBadge()`.
