# 🐸 Froggy Runner

A high-stakes 1D runner game built on Base where precise jumps and daring risks win big.

## Features

- **Precise Jump Mechanics**: Control a toad jumping between platforms with 70% trap rate
- **Risk/Reward Gameplay**: Cash out after first multiplier or risk it all for bigger rewards
- **Onchain Integration**: Entry fees and in-game purchases via OnchainKit on Base
- **Farcaster Native**: Share scores and compete with friends on Farcaster
- **Daily Challenges**: Fresh gameplay with varying risk/reward rates
- **Customization**: Unique toad skins and boost packages

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Blockchain**: Base (L2 on Ethereum)
- **Wallet**: OnchainKit for seamless Base integration
- **Social**: Farcaster Mini App SDK
- **Styling**: Tailwind CSS with Coinbase theme
- **Language**: TypeScript

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_ONCHAINKIT_API_KEY=your_onchainkit_api_key
```

## Game Mechanics

- **Entry Fee**: 0.002 ETH per round
- **Trap Rate**: 70% of platforms are traps
- **Multipliers**: Earn up to 10x your entry fee
- **Coins**: Collect coins for cosmetics and boosts
- **Daily Challenges**: Special levels with unique risk/reward ratios

## Deployment

Deploy to Vercel:

```bash
npm run build
```

## License

MIT
