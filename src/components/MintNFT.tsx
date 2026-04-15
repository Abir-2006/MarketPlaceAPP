// import { useWriteContract, useWaitForTransactionReceipt, type BaseError } from "wagmi"
// import { ABI } from "./ABI"

// function MintNFT()
// {
//     const { data: hash, writeContract, isPending, error } = useWriteContract()
    
//     const { isLoading: isConfirming, isSuccess: isConfirmed } = 
//     useWaitForTransactionReceipt({ hash })

//     async function submit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     const formData = new FormData(e.currentTarget)
//     const name = formData.get('name') as string
//     const description = formData.get('description') as string

//     writeContract({
//       address: '0xa6d58a4Eeb3470F1EEe0d30383652Cf9DA6Cbebc',
//       abi: ABI,
//       functionName: 'mintNFT',
//       args: [name, description],
//     })


//     return (
//     <form onSubmit={submit}>
//       <input name="tokenId" placeholder="69420" required />
//       <button 
//         disabled={isPending} 
//         type="submit"
//       >
//         {isPending ? 'Confirming...' : 'Mint'} 
//       </button>
//       {hash && <div>Transaction Hash: {hash}</div>}
//       {isConfirming && <div>Waiting for confirmation...</div>} 
//       {isConfirmed && <div>Transaction confirmed.</div>} 
//       {error && (
//         <div>Error: {(error as BaseError).shortMessage || error.message}</div>
//       )}
//     </form>
//   )
//   }
// }

// // import { form } from "viem/chains"
// import { useWriteContract } from "wagmi"
// import { ABI } from "./ABI"

// function MintNFT(){
//     const { data: hash, writeContract } = useWriteContract()

//     async function submit(e: React.FormEvent<HTMLFormElement>) {
//     e.preventDefault()
//     const formData = new FormData(e.target as HTMLFormElement)
//     const name = formData.get('name') as string
//     const description = formData.get('description' ) as string
    
//     writeContract({
//         address: '0xa6d58a4Eeb3470F1EEe0d30383652Cf9DA6Cbebc',
//         abi: ABI,
//         functionName: 'mintNFT',
//         args: [name,description],
//     })
//   }

//   return(
//     <form onSubmit={submit}>
//         <label htmlFor="name">NFT NAME</label>
//         <input type="text" placeholder="ABIR" required/>
//         <label htmlFor="description">NFT DESCRIPTION</label>
//         <input type="text" placeholder="THIS IS NFT" required/>

//         <button type="submit">MINT</button>

//         {hash && <div>Transaction Hash: {hash}</div>}
//     </form>
//   )

// }

// export default MintNFT

import { useState } from "react"
import { useWriteContract, useWaitForTransactionReceipt, useWatchContractEvent } from "wagmi"
import { ABI } from "./ABI"
const NFT_ADDRESS = "0x13520cBe41E3e39ADA599B20C9ca6A87d3CF563f";

function MintNFT() {
  const [mintedId, setMintedId] = useState<string | null>(null)
  const { data: hash, writeContract, isPending } = useWriteContract()

  const { isLoading: isConfirming, isSuccess: isConfirmed } = 
    useWaitForTransactionReceipt({ hash })

  // 🔔 Listen for the NFTMinted event in real-time
  useWatchContractEvent({
    address: NFT_ADDRESS,
    abi: ABI,
    eventName: 'NFTMinted',
    onLogs(logs:any) { // Use 'any' or the specific Log type to bypass the index error
      // The event returns: uint256 indexed tokenId, address indexed owner, NFTmetadata metadata
      // logs[0].args allows us to access those parameters
      const tokenId = logs[0].args.tokenId?.toString()
      if (tokenId) {
        setMintedId(tokenId)
      }
    },
  })

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setMintedId(null) // Reset state for a new mint
    const formData = new FormData(e.currentTarget)
    const name = formData.get('name') as string
    const description = formData.get('description') as string

    writeContract({
      address: NFT_ADDRESS,
      abi: ABI,
      functionName: 'mintNFT',
      args: [name, description],
    })
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-slate-900 p-4">
      <div className="w-full max-w-md bg-slate-800 border border-slate-700 rounded-2xl p-8 shadow-2xl">
        <h2 className="text-2xl font-bold text-white mb-2 text-center">Mint Your NFT</h2>
        <p className="text-slate-400 text-sm mb-8 text-center">Enter details to create your digital asset</p>

        <form onSubmit={submit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-1 ml-1">NFT Name</label>
            <input
              name="name"
              type="text"
              placeholder="e.g. Cyber Punk #001"
              required
              className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-sm font-medium text-slate-300 mb-1 ml-1">Description</label>
            <textarea
              name="description"
              placeholder="What makes this NFT special?"
              required
              rows={3}
              className="w-full bg-slate-900 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          <button
            type="submit"
            disabled={isPending || isConfirming}
            className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95 uppercase tracking-wider"
          >
            {isPending ? 'Confirming in Wallet...' : isConfirming ? 'Minting...' : 'MINT NFT'}
          </button>
        </form>

        <div className="mt-6 space-y-3 text-center">
          {/* Success Message with Token ID */}
          {isConfirmed && mintedId && (
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-xl animate-bounce">
              <p className="text-green-400 font-bold">
                🎉 Congrats! You just minted Token #{mintedId}
              </p>
            </div>
          )}

          {hash && (
            <div className="p-3 bg-slate-900/50 border border-blue-500/30 rounded-lg">
              <p className="text-[10px] text-blue-400 font-mono break-all mb-2">TX: {hash}</p>
              <a 
                href={`https://sepolia.etherscan.io/tx/${hash}`} 
                target="_blank" 
                rel="noreferrer"
                className="text-xs text-blue-300 underline hover:text-blue-200 transition-colors"
              >
                View on Etherscan →
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MintNFT