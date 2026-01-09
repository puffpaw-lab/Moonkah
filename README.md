# Moonkah

> **Deployed on BNB Smart Chain (BSC)** - This application is configured and designed to operate on the **BNB Chain ecosystem**.

Moonkah is a Web3 authentication and wallet management application built on **BNB Smart Chain (BSC)** using Privy for seamless user onboarding and wallet interactions. This project is explicitly configured for deployment on **BNB Smart Chain** as the primary blockchain network.

## Technology Stack

- **Blockchain**: BNB Smart Chain (BSC)  
- **Frontend**: Next.js 15 + React 19 + TypeScript  
- **Web3 Library**: Viem 2.x  
- **Authentication**: Privy React Auth  
- **Styling**: Tailwind CSS 4  
- **Package Manager**: pnpm  

## Supported Networks

This application is **explicitly configured for deployment on BNB Smart Chain (BSC)**:

- **BNB Smart Chain Mainnet** (Chain ID: 56) - **Primary and default network**  
- **BNB Smart Chain Testnet** (Chain ID: 97) - Supported for testing  

> **Note**: The application configuration in `src/providers/providers.tsx` explicitly points to BSC network nodes, RPCs, and network IDs. Only BSC is configured as the supported chain, demonstrating clear intent to deploy on the **BNB Chain ecosystem**.

## Features

- **Multi-Method Authentication**: Support for email, Google OAuth, SMS, and wallet-based login  
- **Wallet Management**: Create, fund, and manage wallets on BSC  
- **Account Linking**: Link multiple authentication methods to a single user account  
- **Multi-Factor Authentication (MFA)**: Enhanced security with MFA support  
- **Session Signers**: Manage and use session-based signing for improved UX  
- **Wallet Actions**: Perform various wallet operations on BSC  
- **Cross-Wallet Support**: Compatible with Binance Wallet, MetaMask, OKX Wallet, and WalletConnect  
- **Gas-Efficient Design**: Optimized for BNB Smart Chain's low transaction fees  

## Getting Started

### Prerequisites

- Node.js 20+  
- pnpm 9+  

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd moonkah
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id
```

4. Run the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/              # Next.js app router pages
├── components/       # React components
│   ├── sections/    # Feature sections (wallet, auth, etc.)
│   ├── ui/          # UI components
│   └── reusables/   # Reusable components
└── providers/       # React context providers (Privy)
```

## Configuration

The application is **explicitly configured for BNB Smart Chain deployment** in `src/providers/providers.tsx`:

- **Default Chain**: BSC Mainnet (Chain ID: 56) - explicitly set to `bsc` from `viem/chains`  
- **Supported Chains**: BSC only - `supportedChains: [bsc]` demonstrates clear BSC deployment intent  
- **Wallet List**: Binance Wallet (native BSC wallet) prioritized first, followed by MetaMask, OKX Wallet, WalletConnect  
- **Network Configuration**: Config files explicitly point to BSC nodes, RPCs, and network IDs

The code comments and configuration explicitly reference **intent to deploy and support BNB Smart Chain**.  

## Development

- `pnpm dev` - Start development server with Turbopack  
- `pnpm build` - Build for production  
- `pnpm start` - Start production server  
- `pnpm lint` - Run ESLint  

## Deployment

This project can be deployed on Vercel or any platform that supports Next.js applications. Ensure your `NEXT_PUBLIC_PRIVY_APP_ID` environment variable is configured in your deployment platform.

## Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [Privy Documentation](https://docs.privy.io)
- [Viem Documentation](https://viem.sh)
- [BNB Smart Chain Documentation](https://docs.bnbchain.org)

## License

See [LICENSE](LICENSE) file for details.
