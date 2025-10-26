import React from 'react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { TransactionStatusToast } from './TransactionStatusToast';
import { Minus, Plus, Clock, Shield } from 'lucide-react';

interface MintingCardProps {
  mintAmount: number;
  setMintAmount: (amount: number) => void;
  onMint: () => void;
  stats: {
    price: number;
    difficulty: number;
    remainingTokens: number;
    userBalance: number;
  };
  isLoading: boolean;
  error: string | null;
  currentProof: { progress: number; difficulty: number } | null;
  transactionStatus: 'idle' | 'pending' | 'confirmed' | 'failed';
}

export function MintingCard({
  mintAmount,
  setMintAmount,
  onMint,
  stats,
  isLoading,
  error,
  currentProof,
  transactionStatus
}: MintingCardProps) {
  const totalCost = mintAmount * stats.price;
  const maxMint = Math.min(100, stats.remainingTokens); // Limit to 100 or remaining tokens

  const decrementAmount = () => {
    if (mintAmount > 1) setMintAmount(mintAmount - 1);
  };

  const incrementAmount = () => {
    if (mintAmount < maxMint) setMintAmount(mintAmount + 1);
  };

  return (
    <div className="bg-surface rounded-lg border border-surface p-6 shadow-card">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-text mb-2">Mint Tokens</h2>
        <p className="text-muted text-sm">
          Secure your tokens with X402 proof-of-work protection.
        </p>
      </div>

      {/* Amount Selection */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-text mb-3">
          Amount to mint
        </label>
        <div className="flex items-center space-x-3">
          <Button
            variant="outline"
            onClick={decrementAmount}
            disabled={mintAmount <= 1 || isLoading}
            className="p-2"
          >
            <Minus className="w-4 h-4" />
          </Button>
          
          <Input
            type="number"
            value={mintAmount}
            onChange={(e) => setMintAmount(Math.max(1, Math.min(maxMint, parseInt(e.target.value) || 1)))}
            className="text-center font-mono"
            min={1}
            max={maxMint}
            disabled={isLoading}
          />
          
          <Button
            variant="outline"
            onClick={incrementAmount}
            disabled={mintAmount >= maxMint || isLoading}
            className="p-2"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="mt-2 text-xs text-muted">
          Max: {maxMint.toLocaleString()} tokens
        </div>
      </div>

      {/* Cost Summary */}
      <div className="mb-6 p-4 bg-bg rounded-md border border-surface">
        <div className="flex justify-between items-center mb-2">
          <span className="text-muted">Cost per token</span>
          <span className="text-text font-mono">{stats.price} ETH</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-text font-medium">Total cost</span>
          <span className="text-accent font-mono font-bold">{totalCost.toFixed(6)} ETH</span>
        </div>
      </div>

      {/* X402 Info */}
      <div className="mb-6 flex items-center space-x-3 p-3 bg-accent/10 rounded-md border border-accent/20">
        <Shield className="w-5 h-5 text-accent" />
        <div className="flex-1">
          <div className="text-sm font-medium text-text">X402 Protection Active</div>
          <div className="text-xs text-muted">
            Difficulty: {stats.difficulty} | Prevents bot attacks
          </div>
        </div>
      </div>

      {/* Mint Button */}
      <Button
        onClick={onMint}
        disabled={isLoading || stats.remainingTokens === 0}
        className={`w-full ${currentProof ? 'mint-glow animate-pulse-glow' : ''}`}
        variant="primary"
      >
        {isLoading ? (
          <div className="flex items-center space-x-2">
            <div className="w-4 h-4 border-2 border-bg border-t-transparent rounded-full animate-spin"></div>
            <span>
              {currentProof ? `Computing X402 Proof...` : 'Minting...'}
            </span>
          </div>
        ) : (
          'Start Mint'
        )}
      </Button>

      {error && (
        <div className="mt-4 p-3 bg-error/10 border border-error/20 rounded-md">
          <div className="text-error text-sm">{error}</div>
        </div>
      )}

      <TransactionStatusToast status={transactionStatus} />
    </div>
  );
}