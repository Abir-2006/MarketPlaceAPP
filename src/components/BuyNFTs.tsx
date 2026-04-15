import { useState } from "react";
import { useWriteContract, useReadContract } from "wagmi";
import { waitForTransactionReceipt } from '@wagmi/core';
import { formatUnits } from "viem";
import { ABI } from "./ABI";
import { config } from "../wagmi"; // Ensure this path is correct for your project

// Matches your updated MarketPlace List struct [cite: 8, 9]
type MarketListResult = readonly [bigint, `0x${string}`, bigint, boolean];

const MARKET_ADDRESS = "0x96A164379a22bb4Cd57a575c9103924d75701795";
const TOKEN_ADDRESS = "0xfFC7d61f758353e0047D938287aDEe88160C0212";

export function BuyNFTComponent() {
  const [tokenId, setTokenId] = useState("");
  const [step, setStep] = useState("idle"); 

  const { data: itemData } = useReadContract({
    address: MARKET_ADDRESS,
    abi: ABI,
    functionName: "nftAvailable",
    args: [tokenId ? BigInt(tokenId) : 0n],
    query: { enabled: !!tokenId }
  });

  const item = itemData as MarketListResult | undefined;
  
  // Index 2 is price, Index 3 is isSold based on your MarketPlace struct [cite: 8, 9]
  const price = item?.[2]; 
  const isSold = item?.[3];
  
  const { writeContractAsync } = useWriteContract();

  const handlePurchase = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!price || isSold) return;

    try {
      // STEP 1: APPROVE MARKETPLACE TO SPEND ABIR TOKENS
      setStep("approving");
      const approveHash = await writeContractAsync({
        address: TOKEN_ADDRESS,
        abi: ABI,
        functionName: "approve",
        args: [MARKET_ADDRESS, price],
      });

      // Wait for approval transaction to be mined 
      await waitForTransactionReceipt(config, { hash: approveHash });

      // STEP 2: CALL BUY FUNCTION
      setStep("buying");
      const buyHash = await writeContractAsync({
        address: MARKET_ADDRESS,
        abi: ABI,
        functionName: "buyNFT",
        args: [BigInt(tokenId)],
      });

      // Optional: Wait for the purchase to finish before showing success
      await waitForTransactionReceipt(config, { hash: buyHash });

      setStep("success");
    } catch (err) {
      console.error("Purchase failed:", err);
      setStep("idle");
    }
  };

  return (
    <div className="mb-12 bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-xl">
      <h2 className="text-2xl font-bold mb-4 text-white">Checkout Counter</h2>
      
      <form onSubmit={handlePurchase} className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
        <div>
          <label className="block text-xs text-gray-400 mb-2 uppercase font-bold">Token ID</label>
          <input 
            type="number"
            value={tokenId}
            onChange={(e) => { setTokenId(e.target.value); setStep("idle"); }}
            className="w-full bg-black/40 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-blue-500"
            placeholder="e.g. 1"
          />
        </div>

        <div className="bg-black/20 p-3 rounded-xl border border-white/5 flex flex-col justify-center h-[50px]">
          <span className="text-[10px] text-gray-500 uppercase">Price Details</span>
          <p className="text-white font-bold">
            {price ? `${formatUnits(price, 18)} ABIR` : "---"}
          </p>
        </div>

        <button 
          type="submit"
          disabled={!price || isSold || (step !== "idle" && step !== "success")}
          className="h-[50px] bg-gradient-to-r from-green-600 to-blue-600 rounded-xl font-bold text-white hover:brightness-110 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          {isSold ? "ALREADY SOLD" : 
           step === "idle" ? "BUY NFT" : 
           step === "approving" ? "Approving ABIR..." : 
           step === "buying" ? "Finalizing..." : "🎉 OWNED!"}
        </button>
      </form>

      {/* Dynamic Feedback */}
      {step === "success" && (
        <p className="mt-4 text-green-400 text-sm animate-bounce">
          Success! The NFT has been transferred to your wallet. [cite: 19]
        </p>
      )}
      {tokenId && !price && !itemData && (
        <p className="mt-2 text-red-400 text-xs">This Token ID is not for sale. [cite: 16]</p>
      )}
    </div>
  );
}