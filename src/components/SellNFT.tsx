import { useState } from "react";
import { useWriteContract } from "wagmi";
import { waitForTransactionReceipt } from '@wagmi/core';
import { parseUnits } from "viem";
import { ABI } from "./ABI";
import { config } from "../wagmi"; // Ensure path to your wagmi config is correct

const MARKET_ADDRESS = "0x96A164379a22bb4Cd57a575c9103924d75701795";
const NFT_ADDRESS = "0x13520cBe41E3e39ADA599B20C9ca6A87d3CF563f";

export function SellNFTComponent() {
  const [tokenId, setTokenId] = useState("");
  const [price, setPrice] = useState("");
  const [step, setStep] = useState("idle"); // idle, approving, listing, success

  const { writeContractAsync } = useWriteContract();

  const handleSell = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      // STEP 1: APPROVAL
      setStep("approving");
      const approveHash = await writeContractAsync({
        address: NFT_ADDRESS,
        abi: ABI,
        functionName: "approve",
        args: [MARKET_ADDRESS, BigInt(tokenId)],
      });
      
      // Wait for approval to be mined before proceeding
      await waitForTransactionReceipt(config, { hash: approveHash });
      
      // STEP 2: LISTING
      setStep("listing");
      const priceInWei = parseUnits(price, 18);

      const listHash = await writeContractAsync({
        address: MARKET_ADDRESS,
        abi: ABI,
        functionName: "sellNFT",
        args: [BigInt(tokenId), priceInWei],
      });

      // Wait for listing to be mined
      await waitForTransactionReceipt(config, { hash: listHash });
      
      setStep("success");
    } catch (err) {
      console.error("Sell Process Failed", err);
      setStep("idle");
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900/50 border border-slate-800 rounded-[2.5rem] p-8 shadow-2xl backdrop-blur-sm">
      <div className="text-center mb-8">
        <h3 className="text-2xl font-bold text-white tracking-tight">List Your Asset</h3>
        <p className="text-slate-400 text-sm mt-2">Convert your NFT into ABIR tokens</p>
      </div>

      <form onSubmit={handleSell} className="space-y-6">
        {/* Token ID Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
            Token ID
          </label>
          <input 
            type="number"
            placeholder="e.g. 1" 
            value={tokenId} 
            onChange={(e) => {setTokenId(e.target.value); setStep("idle");}} 
            className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            required 
          />
        </div>

        {/* Price Input */}
        <div className="space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">
            Sale Price
          </label>
          <div className="relative">
            <input 
              type="number"
              step="any"
              placeholder="0.00" 
              value={price} 
              onChange={(e) => {setPrice(e.target.value); setStep("idle");}} 
              className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 transition-all"
              required 
            />
            <span className="absolute right-5 top-1/2 -translate-y-1/2 text-purple-400 font-bold text-sm">
              ABIR
            </span>
          </div>
        </div>
        
        {/* Submit Button */}
        <button 
          type="submit" 
          disabled={step !== "idle" && step !== "success"}
          className={`w-full py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all shadow-lg 
            ${step === 'success' 
              ? 'bg-green-500/20 text-green-400 border border-green-500/50 cursor-default' 
              : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:scale-[1.02] active:scale-95 disabled:opacity-50'
            }`}
        >
          {step === "idle" && "List NFT for Sale"}
          {step === "approving" && (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Step 1: Approving...
            </span>
          )}
          {step === "listing" && (
            <span className="flex items-center justify-center gap-2">
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              Step 2: Listing...
            </span>
          )}
          {step === "success" && "🎉 Listing Complete!"}
        </button>
      </form>

      {/* Success Message UI */}
      {step === "success" && (
        <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-2xl text-center">
          <p className="text-green-400 text-sm font-medium">
            Success! NFT <span className="font-bold">#{tokenId}</span> is now live for <span className="font-bold">{price} ABIR</span>.
          </p>
        </div>
      )}
    </div>
  );
}