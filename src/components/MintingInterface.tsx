import React, { useState, useEffect } from 'react';
import { useAccount } from 'wagmi';
import { MintingCard } from './MintingCard';
import { StatsCard } from './StatsCard';
import { TransactionHistory } from './TransactionHistory';
import { useX402Minting } from '../hooks/useX402Minting';

export function MintingInterface() {
  const { address, isConnected } = useAccount();
  const {
    mintTokens,
    getMintingStats,
    isLoading,
    error,
    currentProof,
    transactionStatus
  } = useX402Minting();

  const [mintAmount, setMintAmount] = useState(1);
  const [stats, setStats] = useState({
    totalMinted: 0,
    difficulty: 1,
    price: 0.001,
    remainingTokens: 1000000,
    userBalance: 0
  });

  useEffect(() => {
    if (isConnected && address) {
      loadStats();
    }
  }, [isConnected, address]);

  const loadStats = async () => {
    try {
      const mintingStats = await getMintingStats();
      setStats(mintingStats);
    } catch (err) {
      console.error('Failed to load stats:', err);
    }
  };

  const handleMint = async () => {
    if (!isConnected || !address) return;
    
    try {
      await mintTokens(mintAmount);
      await loadStats(); // Refresh stats after minting
    } catch (err) {
      console.error('Minting failed:', err);
    }
  };

  if (!isConnected) {
    return (
      <div className="text-center py-16">
        <div className="max-w-md mx-auto">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-surface border-2 border-accent/30 flex items-center justify-center">
            <span className="text-2xl">🔗</span>
          </div>
          <h2 className="text-2xl font-bold text-text mb-4">Connect Your Wallet</h2>
          <p className="text-muted mb-6">
            Connect your Abstract Global Wallet to start minting tokens with X402 proof-of-work protection.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-text mb-4">
          Mint your token
        </h1>
        <p className="text-lg text-muted max-w-2xl mx-auto">
          Fair and transparent token distribution using X402 proof-of-work.
          Prevent bots and ensure equitable access for everyone.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column - Minting Info */}
        <div className="space-y-6">
          <MintingCard
            mintAmount={mintAmount}
            setMintAmount={setMintAmount}
            onMint={handleMint}
            stats={stats}
            isLoading={isLoading}
            error={error}
            currentProof={currentProof}
            transactionStatus={transactionStatus}
          />
          
          <StatsCard stats={stats} />
        </div>

        {/* Right Column - Visual Display */}
        <div className="space-y-6">
          <div className="bg-surface rounded-lg border border-surface p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <div className={`w-32 h-32 mx-auto mb-6 rounded-full border-4 ${
                currentProof ? 'border-accent animate-pulse-glow mint-glow' : 'border-accent/30'
              } flex items-center justify-center relative`}>
                {currentProof ? (
                  <div className="animate-spin-slow">
                    <div className="text-accent glow-text font-bold text-lg">
                      MINT<br />X402
                    </div>
                  </div>
                ) : (
                  <div className="text-accent/60 font-bold text-lg">
                    MINT<br />X402
                  </div>
                )}
                
                {currentProof && (
                  <div className="absolute inset-0 rounded-full border-4 border-accent/50 animate-ping"></div>
                )}
              </div>
              
              <div className="text-center">
                <div className="text-sm text-muted font-mono mb-2">X402</div>
                {currentProof ? (
                  <div className="space-y-2">
                    <div className="text-xs text-accent">Computing proof...</div>
                    <div className="w-full bg-surface border border-accent/30 rounded-full h-2">
                      <div 
                        className="bg-accent h-2 rounded-full transition-all duration-300"
                        style={{ width: `${currentProof.progress}%` }}
                      ></div>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-muted">Ready to mint</div>
                )}
              </div>
            </div>
          </div>

          <TransactionHistory />
        </div>
      </div>
    </div>
  );
}