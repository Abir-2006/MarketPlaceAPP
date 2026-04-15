import { useState } from "react";
import { useAccount, useDisconnect } from "wagmi";

// Import your components
import WalletOption from "./components/wallet_option";
import MintNFT from "./components/MintNFT";
import MyNFTGallery from "./components/UserNFTGallery";
import NFTGallery from "./components/Read_All_NFTs";
import { TokenBuy } from "./components/Token_Buy";
import { SellNFTComponent } from "./components/SellNFT";
import MarketPlaceGallery from "./components/Read_market_nfts";
import { CheckBalance } from "./components/CheckBlance";
import { BuyNFTComponent } from "./components/BuyNFTs";

function App() {
  const { address, isConnected } = useAccount();
  const { disconnect } = useDisconnect();
  const [activeTab, setActiveTab] = useState("HOME");

  // 1. Logic for Login Page
  if (!isConnected) {
    return <WalletOption />;
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white">
      {/* 2. Navbar Section */}
      <nav className="border-b border-slate-800 bg-[#0f172a]/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-black tracking-tighter text-blue-500 mr-4">
              NUTMEG<span className="text-white">NFTs</span>
            </h1>
            
            {/* Desktop Navigation Links */}
            <div className="hidden md:flex gap-6 text-sm font-medium">
              {["HOME", "GALLERY", "MINE", "BUY TOKENS", "BUY NFTS", "SELL"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`transition-colors ${activeTab === tab ? "text-blue-400" : "text-slate-400 hover:text-white"}`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* User Info & Disconnect */}
          <div className="flex items-center gap-4 bg-slate-800/50 p-1.5 rounded-2xl border border-slate-700">
            <div className="px-3 py-1">
              <p className="text-[10px] text-slate-500 font-bold uppercase">Connected Wallet</p>
              <p className="text-xs font-mono text-blue-300">
                {address?.slice(0, 6)}...{address?.slice(-4)}
              </p>
            </div>
            <button
              onClick={() => disconnect()}
              className="bg-red-500/10 hover:bg-red-500/20 text-red-400 px-4 py-2 rounded-xl text-xs font-bold transition-all border border-red-500/20"
            >
              Disconnect
            </button>
          </div>
        </div>
      </nav>

      {/* 3. Page Routing Logic */}
      <main className="max-w-7xl mx-auto p-6">
        
        {activeTab === "HOME" && (
          <div className="py-20 text-center">
            <h2 className="text-5xl font-bold mb-6">Welcome to NutmegNFTs</h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              The ultimate circular economy marketplace. Mint assets, trade with ABIR tokens, 
              and exchange your tokens back to Sepolia ETH anytime.
            </p>
          </div>
        )}

        {activeTab === "GALLERY" && <NFTGallery />}

        {activeTab === "MINE" && (
          <div className="space-y-12">
            <MintNFT />
            <MyNFTGallery />
          </div>
        )}

        {activeTab === "BUY TOKENS" && (
          <div className="flex flex-col items-center gap-8 py-10">
            <CheckBalance />
            <TokenBuy />
          </div>
        )}

        {activeTab === "BUY NFTS" && (
          <div className="space-y-12">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2">
                <BuyNFTComponent />
              </div>
              <div className="lg:col-span-1">
                <CheckBalance />
              </div>
            </div>
            <MarketPlaceGallery />
          </div>
        )}

        {activeTab === "SELL" && (
          <div className="space-y-12">
            <div className="max-w-md mx-auto">
                <SellNFTComponent />
            </div>
            <MyNFTGallery />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;