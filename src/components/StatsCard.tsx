import React from 'react';
import { TrendingUp, Users, Zap, Coins } from 'lucide-react';

interface StatsCardProps {
  stats: {
    totalMinted: number;
    difficulty: number;
    remainingTokens: number;
    userBalance: number;
  };
}

export function StatsCard({ stats }: StatsCardProps) {
  const mintProgress = (1000000 - stats.remainingTokens) / 1000000 * 100;

  return (
    <div className="bg-surface rounded-lg border border-surface p-6 shadow-card">
      <h3 className="text-lg font-bold text-text mb-4">Minting Statistics</h3>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="text-center p-3 bg-bg rounded-md">
          <Coins className="w-6 h-6 text-accent mx-auto mb-2" />
          <div className="text-xl font-bold text-text">{stats.totalMinted.toLocaleString()}</div>
          <div className="text-xs text-muted">Total Minted</div>
        </div>
        
        <div className="text-center p-3 bg-bg rounded-md">
          <Zap className="w-6 h-6 text-accent mx-auto mb-2" />
          <div className="text-xl font-bold text-text">{stats.difficulty}</div>
          <div className="text-xs text-muted">X402 Difficulty</div>
        </div>
      </div>

      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted">Mint Progress</span>
            <span className="text-text">{mintProgress.toFixed(1)}%</span>
          </div>
          <div className="w-full bg-bg rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all duration-300"
              style={{ width: `${mintProgress}%` }}
            ></div>
          </div>
          <div className="text-xs text-muted mt-1">
            {stats.remainingTokens.toLocaleString()} tokens remaining
          </div>
        </div>

        <div className="pt-4 border-t border-surface">
          <div className="flex justify-between items-center">
            <span className="text-muted">Your Balance</span>
            <span className="text-accent font-bold">{stats.userBalance} tokens</span>
          </div>
        </div>
      </div>
    </div>
  );
}