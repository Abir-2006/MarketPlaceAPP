import { useReadContract, useAccount } from 'wagmi';
import { formatUnits } from 'viem';
import { ABI } from './ABI';
const TOKEN_ADDRESS = "0xfFC7d61f758353e0047D938287aDEe88160C0212";

export function CheckBalance() {
  const { address } = useAccount(); // Automatically gets the connected user's address

  const { 
    data: balance, 
    isLoading, 
    isError, 
    refetch, 
    isFetching 
  } = useReadContract({
    address: TOKEN_ADDRESS,
    abi: ABI,
    functionName: 'checkBalance',
    args: [address || '0x0000000000000000000000000000000000000000'],
    query: {
        enabled: !!address, // Only run the query if a wallet is connected
    }
  });

  // Convert raw BigInt (e.g. 1000000000000000000) to "1.0"
  const formattedBalance = balance 
    ? parseFloat(formatUnits(balance as bigint, 18)).toLocaleString(undefined, { minimumFractionDigits: 2 }) 
    : "0.00";

  return (
    <div className="p-6 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-md max-w-xs">
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Your ABIR Balance
        </span>
        
        <div className="flex items-baseline gap-2">
          {isLoading ? (
            <div className="h-8 w-24 bg-white/10 animate-pulse rounded" />
          ) : isError ? (
            <span className="text-red-400 font-bold text-xl">Error</span>
          ) : (
            <span className="text-3xl font-bold text-white tracking-tight">
              {formattedBalance}
            </span>
          )}
          <span className="text-purple-400 font-semibold text-sm">ABIR</span>
        </div>
      </div>

      <button 
        onClick={() => refetch()}
        disabled={isFetching || !address}
        className="mt-4 w-full py-2 px-4 bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all border border-white/5 flex items-center justify-center gap-2"
      >
        {isFetching ? (
          <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin" />
        ) : null}
        {isFetching ? 'UPDATING...' : 'REFRESH BALANCE'}
      </button>

      {!address && (
        <p className="text-[10px] text-orange-400 mt-2 text-center">
          Connect wallet to see balance
        </p>
      )}
    </div>
  );
}


// import { useReadContract } from 'wagmi'
// import { ABI } from './ABI'
// import { useState } from 'react'

// function CheckBalance(){
//     const { data: balance, isLoading, isError } = useReadContract({
//     address: '0xa6d58a4Eeb3470F1EEe0d30383652Cf9DA6Cbebc',
//     abi: ABI,
//     functionName: 'checkBalance',
//     args: ['0x03A71968491d55603FFe1b11A9e23eF013f75bCF'],
//     // query: {
//     //   enabled: searchId !== null,
//     // },
//   })

//   return(
//     <div>Balance: {balance?.toString()}</div>
//   )
// }