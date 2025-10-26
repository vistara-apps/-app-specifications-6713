import React, { useState } from 'react';
import { ExternalLink, Clock, CheckCircle, XCircle } from 'lucide-react';

interface Transaction {
  id: string;
  type: 'mint';
  amount: number;
  status: 'pending' | 'confirmed' | 'failed';
  timestamp: Date;
  hash?: string;
}

export function TransactionHistory() {
  const [transactions] = useState<Transaction[]>([
    {
      id: '1',
      type: 'mint',
      amount: 5,
      status: 'confirmed',
      timestamp: new Date(Date.now() - 1000 * 60 * 5),
      hash: '0x1234...5678'
    },
    {
      id: '2',
      type: 'mint',
      amount: 10,
      status: 'pending',
      timestamp: new Date(Date.now() - 1000 * 60 * 2),
      hash: '0x9876...4321'
    }
  ]);

  const getStatusIcon = (status: Transaction['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-muted" />;
      case 'confirmed':
        return <CheckCircle className="w-4 h-4 text-success" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-error" />;
    }
  };

  const getStatusColor = (status: Transaction['status']) => {
    switch (status) {
      case 'pending':
        return 'text-muted';
      case 'confirmed':
        return 'text-success';
      case 'failed':
        return 'text-error';
    }
  };

  return (
    <div className="bg-surface rounded-lg border border-surface p-6 shadow-card">
      <h3 className="text-lg font-bold text-text mb-4">Recent Transactions</h3>
      
      {transactions.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-muted">No transactions yet</div>
        </div>
      ) : (
        <div className="space-y-3">
          {transactions.map((tx) => (
            <div key={tx.id} className="flex items-center justify-between p-3 bg-bg rounded-md">
              <div className="flex items-center space-x-3">
                {getStatusIcon(tx.status)}
                <div>
                  <div className="text-sm font-medium text-text">
                    Mint {tx.amount} tokens
                  </div>
                  <div className="text-xs text-muted">
                    {tx.timestamp.toLocaleTimeString()}
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`text-xs font-medium ${getStatusColor(tx.status)}`}>
                  {tx.status}
                </span>
                {tx.hash && (
                  <a
                    href={`https://explorer.abs.xyz/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-accent hover:text-accent/80 transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}