import { useConnect, useConnectors } from "wagmi";

function WalletOption() {
  const { connect, status, error } = useConnect();
  const connectors = useConnectors();

  return (
    <div className="flex items-center justify-center min-h-[80vh] px-4">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
        
        {/* Header & Branding */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 mb-4">
            <span className="text-2xl">🔐</span>
          </div>
          <h2 className="text-2xl font-bold text-white tracking-tight text-center">
            Connect to <span className="text-blue-500">NutmegNFTs</span>
          </h2>
          <p className="text-slate-400 mt-2 text-sm">
            Select a wallet to start managing your assets.
          </p>
        </div>

        {/* Wallet List */}
        <div className="space-y-3">
          {connectors.map((connector) => (
            <button
              key={connector.uid}
              // YOUR ORIGINAL LOGIC
              onClick={() => connect({ connector })}
              type="button"
              // ADDED: cursor-pointer for the hand style
              className="cursor-pointer w-full flex items-center justify-between px-5 py-4 bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-blue-500/50 rounded-2xl transition-all active:scale-[0.98] group"
            >
              <span className="font-semibold text-white">{connector.name}</span>
              <span className="text-xs font-bold text-blue-500 opacity-0 group-hover:opacity-100 transition-opacity">
                Connect →
              </span>
            </button>
          ))}
        </div>

        {/* User Messages */}
        <div className="mt-6 text-center">
          {status === 'pending' && (
            <p className="text-sm text-blue-400 animate-pulse font-medium">
              Waiting for Wallet approval...
            </p>
          )}
          {error && (
            <p className="text-xs text-red-400 mt-2 bg-red-400/10 py-2 rounded-lg border border-red-400/20">
              Connection failed. Please try again.
            </p>
          )}
        </div>

        <p className="mt-8 text-center text-[10px] text-slate-600 uppercase tracking-[0.2em] font-bold">
          Secure Blockchain Auth
        </p>
      </div>
    </div>
  );
}

export default WalletOption;