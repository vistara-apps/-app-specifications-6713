import React, { useEffect, useState } from 'react';
import { CheckCircle, Clock, XCircle, ExternalLink } from 'lucide-react';

interface TransactionStatusToastProps {
  status: 'idle' | 'pending' | 'confirmed' | 'failed';
  hash?: string;
}

export function TransactionStatusToast({ status, hash }: TransactionStatusToastProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (status !== 'idle') {
      setIsVisible(true);
      const timer = setTimeout(() => setIsVisible(false), 5000);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
    }
  }, [status]);

  if (!isVisible || status === 'idle') return null;

  const getStatusConfig = () => {
    switch (status) {
      case 'pending':
        return {
          icon: <Clock className="w-5 h-5 text-muted animate-spin" />,
          title: 'Transaction Pending',
          description: 'Your transaction is being processed...',
          bgColor: 'bg-surface',
          borderColor: 'border-muted'
        };
      case 'confirmed':
        return {
          icon: <CheckCircle className="w-5 h-5 text-success" />,
          title: 'Transaction Confirmed',
          description: 'Your tokens have been minted successfully!',
          bgColor: 'bg-success/10',
          borderColor: 'border-success'
        };
      case 'failed':
        return {
          icon: <XCircle className="w-5 h-5 text-error" />,
          title: 'Transaction Failed',
          description: 'Your transaction could not be processed.',
          bgColor: 'bg-error/10',
          borderColor: 'border-error'
        };
      default:
        return null;
    }
  };

  const config = getStatusConfig();
  if (!config) return null;

  return (
    <div className={`fixed top-4 right-4 max-w-sm p-4 ${config.bgColor} border ${config.borderColor} rounded-lg shadow-modal z-50 transform transition-all duration-300`}>
      <div className="flex items-start space-x-3">
        {config.icon}
        <div className="flex-1">
          <h4 className="text-sm font-medium text-text">{config.title}</h4>
          <p className="text-xs text-muted mt-1">{config.description}</p>
          {hash && (
            <a
              href={`https://explorer.abs.xyz/tx/${hash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-xs text-accent hover:text-accent/80 mt-2"
            >
              <span>View on explorer</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}