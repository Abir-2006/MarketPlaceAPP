import { useState } from "react";
import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
import { parseEther } from "viem";
import { ABI } from "./ABI";

const TOKEN_ADDRESS = "0xfFC7d61f758353e0047D938287aDEe88160C0212";

export function TokenBuy() {
  const [amount, setAmount] = useState("");
  const { data: hash, writeContract, isPending, error } = useWriteContract();

  const { isLoading: isConfirming, isSuccess: isConfirmed } = 
    useWaitForTransactionReceipt({ hash });

  const ethCost = amount ? (Number(amount) / 100000).toFixed(5) : "0";

  async function submit(e: React.FormEvent<HTMLFormElement>) { 
    e.preventDefault(); 
    if (!amount || isPending) return;

    writeContract({
      address: TOKEN_ADDRESS,
      abi: ABI,
      functionName: 'tokenbuy',
      args: [BigInt(amount)],
      value: parseEther(ethCost),
    });
  } 

  return (
    <div className="min-h-[400px] flex items-center justify-center p-4">
      {/* Main Glass Card */}
      <div className="w-full max-w-md bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        
        {/* Decorative Background Glows */}
        <div className="absolute -top-24 -left-24 w-48 h-48 bg-purple-500/30 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-blue-500/30 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h1 className="text-2xl font-bold text-white mb-2">Buy ABIR Tokens</h1>
          <p className="text-gray-400 text-sm mb-8">Get custom tokens to start trading NFTs.</p>

          <form onSubmit={submit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider ml-1">
                Amount to Receive
              </label>
              <div className="relative">
                <input 
                  type="number"
                  placeholder="0.0"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-black/20 border border-white/10 rounded-2xl py-4 px-5 text-white text-xl focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all placeholder:text-gray-600"
                  required 
                />
                <span className="absolute right-5 top-1/2 -translate-y-1/2 text-purple-400 font-bold">ABIR</span>
              </div>
              <div className="flex justify-between px-1 text-xs text-gray-500">
                <span>Rate: 1 ETH = 100k ABIR</span>
                <span>Est. Cost: <span className="text-gray-300 font-mono">{ethCost} Sepolia ETH</span></span>
              </div>
            </div>

            <button 
              type="submit"
              disabled={isPending || isConfirming}
              className="w-full py-4 rounded-2xl font-bold text-white transition-all bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-purple-500/20"
            >
              {isPending ? 'Confirming...' : isConfirming ? 'Minting Tokens...' : 'Purchase Now'}
            </button>

            {/* Status Messages */}
            <div className="pt-2">
              {isConfirmed && (
                <div className="bg-green-500/10 border border-green-500/20 text-green-400 text-sm p-3 rounded-xl text-center">
                  🎉 Success! Tokens added to your wallet.
                </div>
              )}
              {error && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs p-3 rounded-xl break-all">
                  {error.message.includes("User rejected") ? "Transaction cancelled." : "Transaction failed."}
                </div>
              )}
              {hash && (
                <div className="mt-4 text-center">
                  <a 
                    href={`https://sepolia.etherscan.io/tx/${hash}`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="text-xs text-blue-400 hover:text-blue-300 transition-colors underline"
                  >
                    View on Etherscan →
                  </a>
                </div>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}



// import { useWriteContract, useWaitForTransactionReceipt } from "wagmi";
// import { parseEther } from "viem"; // Essential for converting "0.01" to Wei
// import { ABI } from "./ABI";

// function TokenBuy() {
//   const { data: hash, writeContract, isPending, error } = useWriteContract();

//   const { isLoading: isConfirming, isSuccess: isConfirmed } = 
//     useWaitForTransactionReceipt({ hash });

//   async function submit(e: React.FormEvent<HTMLFormElement>) { 
//     e.preventDefault(); 
//     const formData = new FormData(e.currentTarget);
//     const amount = formData.get('amount') as string;
    
//     // Logic: Calculate ETH cost based on your 1:100,000 rate
//     // If user wants 100,000 tokens, cost is 1 ETH.
//     const ethCost = (Number(amount) / 100000).toString();

//     writeContract({
//       address: '0xa6d58a4Eeb3470F1EEe0d30383652Cf9DA6Cbebc',
//       abi: ABI,
//       functionName: 'tokenbuy',
//       args: [BigInt(amount)], // Convert string to BigInt for the contract
//       value: parseEther(ethCost), // THIS sends the actual Sepolia ETH
//     });
//   } 

//   return (
//     <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4">
//       <h1 className="text-xl font-bold">Buy ABIR Tokens</h1>
//       <p className="text-sm text-gray-500">Rate: 100,000 ABIR = 1 ETH</p>
      
//       <form onSubmit={submit} className="flex flex-col gap-3">
//         <input 
//           name="amount" // Changed name to match the logic
//           type="number"
//           placeholder="How many tokens?" 
//           className="border p-2 rounded text-black"
//           required 
//         />
        
//         <button 
//           type="submit"
//           className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
//           disabled={isPending || isConfirming}
//         >
//           {isPending ? 'Confirm in Wallet...' : isConfirming ? 'Minting...' : 'BUY TOKENS'}
//         </button>

//         {/* Feedback Section */}
//         {isConfirmed && <div className="text-green-600">Successfully bought tokens!</div>}
//         {error && <div className="text-red-500 text-xs">Error: {error.message}</div>}
//         {hash && (
//           <a 
//             href={`https://sepolia.etherscan.io/tx/${hash}`} 
//             target="_blank" 
//             className="text-blue-400 underline text-xs"
//           >
//             View on Etherscan
//           </a>
//         )}
//       </form>
//     </div>
//   );
// }