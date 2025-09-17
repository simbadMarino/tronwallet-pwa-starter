import React from 'react'
import { useWallet } from '@tronweb3/tronwallet-adapter-react-hooks'

export function Demo() {
  const { wallet, connected, connect, disconnect, signMessage } = useWallet()

  async function doSign() {
    try {
      const msg = 'TronWallet PWA demo — ' + new Date().toISOString()
      const sig = await signMessage(msg)
      alert('Signed message:\n' + sig)
    } catch (err) {
      console.error(err)
      alert('Sign failed: ' + (err?.message || err))
    }
  }

  return (
    <div>
      <div className="mb-3">
        <strong>Status:</strong> {connected ? 'Connected' : 'Not connected'}
      </div>
      <div className="mb-3">
        <strong>Address:</strong> {connected ? wallet?.address : '—'}
      </div>

      <div className="flex gap-2">
        {!connected ? (
          <button className="px-4 py-2 rounded-lg bg-orange-500 text-black font-semibold" onClick={() => connect()}>
            Connect
          </button>
        ) : (
          <button className="px-4 py-2 rounded-lg bg-red-500 text-white" onClick={() => disconnect()}>
            Disconnect
          </button>
        )}

        <button className="px-4 py-2 rounded-lg bg-slate-600" onClick={doSign} disabled={!connected}>
          Sign message
        </button>
      </div>
    </div>
  )
}
