import { useReadContract } from "wagmi"
import { ABI } from "./ABI"

// Define the shape of your Metadata based on your Solidity Struct
interface NFTMetadata {
  name: string;
  description: string;
}
const NFT_ADDRESS = "0x13520cBe41E3e39ADA599B20C9ca6A87d3CF563f";

function NFTGallery() {
  const { data, isError, isLoading, refetch } = useReadContract({
    address: NFT_ADDRESS,
    abi: ABI,
    functionName: 'getAllNFTs',
  })

  // Cast data to our interface for better TypeScript support
  const nfts = data as NFTMetadata[] | undefined;

  return (
    <div className="min-h-screen bg-slate-900 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white">NFT Collection</h2>
            <p className="text-slate-400 mt-1">Explore all minted digital assets on-chain</p>
          </div>
          <button 
            onClick={() => refetch()}
            className="bg-slate-800 hover:bg-slate-700 text-slate-300 px-4 py-2 rounded-lg border border-slate-700 transition-colors"
          >
            Refresh Gallery
          </button>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-slate-800 rounded-2xl animate-pulse border border-slate-700"></div>
            ))}
          </div>
        )}

        {/* Error State */}
        {isError && (
          <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl text-red-400 text-center">
            Failed to load NFTs. Make sure your contract is deployed on the correct network.
          </div>
        )}

        {/* Empty State */}
        {nfts?.length === 0 && !isLoading && (
          <div className="text-center py-20 bg-slate-800/50 rounded-2xl border border-dashed border-slate-700">
            <p className="text-slate-500">No NFTs found in this contract yet.</p>
          </div>
        )}

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {nfts?.map((nft, index) => (
            <div 
              key={index} 
              className="group bg-slate-800 border border-slate-700 rounded-2xl overflow-hidden hover:border-blue-500/50 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.15)]"
            >
              {/* Placeholder Image (Since your contract only stores text) */}
              <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center relative">
                <span className="text-white/20 text-6xl font-bold italic select-none">#{index + 1}</span>
                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md px-2 py-1 rounded text-[10px] text-white font-mono uppercase tracking-widest">
                   Verified
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-xl font-bold text-white truncate pr-2">
                    {nft.name || "Untitled NFT"}
                  </h3>
                  <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded">
                    ID: {index + 1}
                  </span>
                </div>
                <p className="text-slate-400 text-sm line-clamp-2 h-10">
                  {nft.description || "No description provided for this asset."}
                </p>
                
                <div className="mt-4 pt-4 border-t border-slate-700 flex justify-between items-center">
                  <span className="text-[10px] uppercase text-slate-500 font-bold tracking-wider">Blockchain Asset</span>
                  <button className="text-xs text-blue-400 font-semibold hover:text-blue-300 transition-colors">
                    View Details →
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default NFTGallery