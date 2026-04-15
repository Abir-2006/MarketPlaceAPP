import { useReadContract, useAccount } from "wagmi";
import { ABI } from "./ABI"; // Your NFT Contract ABI

// Matches your updated Solidity struct: id_metadata
interface IdMetadata {
  tokenId: bigint;
  nftmetadata: {
    name: string;
    description: string;
  };
}
const NFT_ADDRESS = "0x13520cBe41E3e39ADA599B20C9ca6A87d3CF563f";

export default function MyNFTGallery() {
  const { address, isConnected } = useAccount();

  const { data, isError, isLoading, refetch } = useReadContract({
    address: NFT_ADDRESS,
    abi: ABI,
    functionName: 'getNFTsofOwner',
    account: address, // This maps to msg.sender in your Solidity function
    query: {
      enabled: !!address, // Only fetch if wallet is connected
    }
  });

  const nfts = data as IdMetadata[] | undefined;

  return (
    <div className="min-h-screen bg-[#020617] p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Your NFT Vault</h2>
            <p className="text-slate-400 mt-1 text-sm">Manage assets owned by {address?.slice(0,6)}...{address?.slice(-4)}</p>
          </div>
          <button 
            onClick={() => refetch()}
            className="bg-[#1e293b] hover:bg-slate-700 text-slate-300 px-5 py-2 rounded-xl border border-slate-700 transition-all text-sm font-medium"
          >
            Refresh Vault
          </button>
        </div>

        {/* Loading / Error States */}
        {isLoading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-72 bg-slate-800/50 rounded-3xl animate-pulse border border-slate-700"></div>
            ))}
          </div>
        )}

        {!isConnected && (
          <div className="text-center py-20 bg-slate-800/20 rounded-3xl border border-dashed border-slate-700">
            <p className="text-slate-500">Please connect your wallet to view your collection.</p>
          </div>
        )}

        {/* NFT Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {nfts?.map((item) => (
            <div 
              key={item.tokenId.toString()} 
              className="group bg-[#0f172a] border border-slate-800 rounded-[2.5rem] overflow-hidden hover:border-blue-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.1)]"
            >
              {/* Image Placeholder with Gradient & ID */}
              <div className="h-52 bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center relative m-2 rounded-[2rem]">
                <span className="text-white/20 text-7xl font-black italic select-none">
                    #{item.tokenId.toString()}
                </span>
                <div className="absolute top-4 right-4 bg-black/30 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-widest border border-white/10">
                    Verified
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6 pt-2">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-white truncate pr-2 uppercase tracking-wide">
                    {item.nftmetadata.name}
                  </h3>
                  <span className="text-[10px] font-mono text-blue-400 bg-blue-400/10 px-2 py-1 rounded-md border border-blue-400/20">
                    ID: {item.tokenId.toString()}
                  </span>
                </div>

                <p className="text-slate-400 text-xs font-medium uppercase tracking-tight line-clamp-2 h-8 mb-6">
                  {item.nftmetadata.description}
                </p>
                
                <div className="pt-4 border-t border-slate-800/50 flex flex-col gap-3">
                  <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500 tracking-widest">
                    <span>Blockchain Asset</span>
                    <span className="text-blue-400">ERC-721</span>
                  </div>
                  
                  {/* Action Button for Selling */}
                  <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl text-white text-xs font-bold transition-all active:scale-95 uppercase tracking-widest">
                    List for Sale
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}