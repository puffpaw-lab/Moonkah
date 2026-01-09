"use client";

import { PrivyProvider } from "@privy-io/react-auth";
import { bsc } from "viem/chains";

/**
 * Providers component configured for BNB Smart Chain (BSC) deployment.
 * 
 * This application is designed and configured to deploy on BNB Smart Chain (BSC).
 * - Default Chain: BSC Mainnet (Chain ID: 56)
 * - Supported Chains: BSC Mainnet only
 * - Primary wallet: Binance Wallet (native BSC wallet)
 * 
 * Configuration explicitly points to BSC network nodes and RPCs.
 */
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <PrivyProvider
        appId={process.env.NEXT_PUBLIC_PRIVY_APP_ID as string}
        config={{
          loginMethods: ["email", "google", "wallet", "sms"],
          // Configured for BNB Smart Chain (BSC) - Chain ID: 56
          defaultChain: bsc,
          // Only BSC is supported - explicitly configured for BNB Chain ecosystem
          supportedChains: [bsc],
          appearance: {
            theme: "dark",
            accentColor: "#FF4C33",
            showWalletLoginFirst: true,
            // Wallet list prioritized for BSC: Binance Wallet (native BSC wallet) listed first
            walletList: [
              'binance',      // Native BSC wallet - primary choice for BNB Chain
              'metamask',
              'okx_wallet',
              'wallet_connect' 
            ]
          },
          // embeddedWallets: {
          //   createOnLogin: 'users-without-wallets',
          // }
        }}
      >
      {children}
    </PrivyProvider>
  );
}
