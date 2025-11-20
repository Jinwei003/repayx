# RepayX — Blockchain-Backed Loan Repayment Tracker

RepayX is a full-stack dApp to record and track personal loan repayments, simulate repayment schedules, store repayment proofs on-chain, and earn prototype RPX tokens for consistent repayments.

## Monorepo Structure

```
repayx/
├─ frontend/        # React + Vite + Tailwind
├─ backend/         # Node + Express + MongoDB
├─ contracts/       # Hardhat + Solidity
├─ .gitignore
└─ README.md
```

## Tech Stack

- Frontend: React, Vite, TailwindCSS, Axios, React Router, Ethers, Chart.js
- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Bcrypt, CORS, Dotenv
- Smart Contracts: Solidity, Hardhat, OpenZeppelin; target: Polygon Amoy Testnet

## Frontend: Getting Started

```
cd frontend
npm install
npm run dev
```

## Backend: Getting Started

Create `.env` with:

```
MONGO_URI=
JWT_SECRET=
PORT=5000
```

Then run:

```
cd backend
npm install
npm start
```

Health check:

```
GET /api/ping
```

## Contracts: Getting Started

```
cd contracts
npm install
npx hardhat compile
```

Deployment script placeholder is located under `contracts/scripts/deploy.js`.

## Environment Variables

- Backend: `MONGO_URI`, `JWT_SECRET`, `PORT`
- Contracts: Network RPC and private keys are provided via local environment only and never committed

## Notes

- No secrets are committed. Use environment files for sensitive configuration.
- This repository is for Sprint 0 initialization and scaffolding.