import React from 'react'
import { WalletProvider } from '@tronweb3/tronwallet-adapter-react-hooks'
import { WalletModalProvider, WalletActionButton } from '@tronweb3/tronwallet-adapter-react-ui'
import { TronLinkAdapter } from '@tronweb3/tronwallet-adapter-tronlink'
import { WalletConnectAdapter } from '@tronweb3/tronwallet-adapter-walletconnect'

const wallets = [
  new TronLinkAdapter(),
  new WalletConnectAdapter()
]

export default function App() {
  return (
    <WalletProvider wallets={wallets} autoConnect={true}>
      <WalletModalProvider>
        <div style={{ padding: '2rem' }}>
          <h1>TRON Wallet PWA</h1>
          <WalletActionButton />
        </div>
      </WalletModalProvider>
    </WalletProvider>
  )
}
