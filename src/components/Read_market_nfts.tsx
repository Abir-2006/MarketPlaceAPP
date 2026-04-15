import { useReadContract } from "wagmi";
import { formatUnits } from "viem";
import { ABI } from "./ABI"; // Marketplace ABI

interface MarketItem {
  tokenId: bigint;
  seller: string;
  price: bigint;
  isSold: boolean;
}
const MARKET_ADDRESS = "0x96A164379a22bb4Cd57a575c9103924d75701795";

function MarketplaceGallery() {
  const { data, isError, isLoading, refetch } = useReadContract({
    address: MARKET_ADDRESS,
    abi: ABI,
    functionName: 'alvailableNFTs',
  });

  const availableItems = data as MarketItem[] | undefined;

  return (
    <div className="min-h-screen bg-slate-950 p-8 text-white">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl font-extrabold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Marketplace
            </h2>
            <p className="text-slate-400 mt-2 text-lg">Buy unique NFTs using ABIR tokens</p>
          </div>
          <button 
            onClick={() => refetch()}
            className="px-6 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all text-sm font-medium backdrop-blur-sm"
          >
            🔄 Refresh Listings
          </button>
        </div>

        {/* States */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-white/5 rounded-3xl animate-pulse border border-white/5" />
            ))}
          </div>
        )}

        {availableItems?.length === 0 && !isLoading && (
          <div className="flex flex-col items-center justify-center py-32 border-2 border-dashed border-white/10 rounded-3xl bg-white/5">
            <span className="text-5xl mb-4">🏜️</span>
            <p className="text-slate-500 text-xl font-medium">No items currently listed for sale.</p>
          </div>
        )}

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {availableItems?.map((item) => (
            <div 
              key={item.tokenId.toString()} 
              className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300 hover:border-purple-500/50 hover:shadow-2xl hover:shadow-purple-500/10"
            >
              {/* Card Image Area */}
              <div className="h-56 bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center relative">
                <div className="absolute inset-0 opacity-20 group-hover:opacity-40 transition-opacity bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <span className="text-6xl font-black text-white/10 group-hover:text-purple-500/20 transition-colors">
                  #{item.tokenId.toString()}
                </span>
                
                {/* Seller Badge */}
                <div className="absolute bottom-4 left-4 right-4 py-2 px-3 bg-black/40 backdrop-blur-md rounded-xl border border-white/10">
                  <p className="text-[10px] text-slate-400 uppercase tracking-tighter">Seller</p>
                  <p className="text-xs font-mono truncate">{item.seller}</p>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-sm text-slate-400 font-medium">Current Price</h3>
                    <div className="flex items-baseline gap-1">
                      <span className="text-2xl font-bold text-white">
                        {formatUnits(item.price, 18)}
                      </span>
                      <span className="text-xs font-bold text-purple-400 uppercase">ABIR</span>
                    </div>
                  </div>
                </div>

                {/* This button just links to your Buy component logic */}
                <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl font-bold hover:from-blue-500 hover:to-purple-500 transition-all shadow-lg shadow-blue-500/20 active:scale-95">
                  View NFT
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MarketplaceGallery;