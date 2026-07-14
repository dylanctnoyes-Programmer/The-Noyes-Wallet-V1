import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Landmark, AlertTriangle, CheckCircle2, ArrowRight, Loader2 } from 'lucide-react';

export function OffRampView() {
  const [step, setStep] = useState<'input' | 'processing' | 'success'>('input');
  const [amount, setAmount] = useState('');
  const [iban, setIban] = useState('');
  const [error, setError] = useState('');

  const handleWithdraw = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !iban) {
      setError('Please fill in all fields');
      return;
    }
    
    // Basic IBAN validation (simplified)
    if (iban.length < 15) {
      setError('Invalid IBAN format');
      return;
    }

    setError('');
    setStep('processing');

    // Simulate API call
    setTimeout(() => {
      setStep('success');
    }, 2000);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">IBAN Off-ramp</h2>
        <p className="text-slate-500 text-sm">Convert EUR-S to Fiat currency</p>
      </div>

      {step === 'input' && (
        <motion.form 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          onSubmit={handleWithdraw}
          className="space-y-6"
        >
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
            <Landmark className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-blue-900">Bank Transfer Info</h4>
              <p className="text-xs text-blue-700 mt-1">
                Transfers typically take 1-3 business days. A 1% processing fee applies to all off-ramp transactions.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Amount (EUR-S)</label>
              <div className="relative">
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="0.00"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">EUR-S</span>
              </div>
              <div className="flex justify-between mt-1 text-xs text-slate-500">
                <span>Available: 1,250.00 EUR-S</span>
                <span>Fee: {(Number(amount || 0) * 0.01).toFixed(2)} EUR-S</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Recipient IBAN</label>
              <input
                type="text"
                value={iban}
                onChange={(e) => setIban(e.target.value.toUpperCase())}
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="DE89 3704..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Account Holder Name</label>
              <input
                type="text"
                className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="John Doe"
              />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              <AlertTriangle className="w-4 h-4" />
              {error}
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-indigo-200 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
          >
            Confirm Withdrawal
            <ArrowRight className="w-5 h-5" />
          </button>
        </motion.form>
      )}

      {step === 'processing' && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-12 space-y-4"
        >
          <div className="relative">
            <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Landmark className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
          <h3 className="text-lg font-bold text-slate-900">Processing Withdrawal</h3>
          <p className="text-slate-500 text-center max-w-xs">
            Initiating secure transfer to bank account ending in •••{iban.slice(-4)}
          </p>
        </motion.div>
      )}

      {step === 'success' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex flex-col items-center justify-center py-8 space-y-6"
        >
          <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-emerald-600" />
          </div>
          
          <div className="text-center space-y-2">
            <h3 className="text-2xl font-bold text-slate-900">Withdrawal Initiated</h3>
            <p className="text-slate-500">
              Your funds are on the way. You will receive a confirmation email shortly.
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-4 w-full space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Amount</span>
              <span className="font-bold text-slate-900">€{amount}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Fee</span>
              <span className="font-bold text-slate-900">€{(Number(amount) * 0.01).toFixed(2)}</span>
            </div>
            <div className="h-px bg-slate-200 my-2"></div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-500">Total Deducted</span>
              <span className="font-bold text-indigo-600">{(Number(amount) * 1.01).toFixed(2)} EUR-S</span>
            </div>
          </div>

          <button
            onClick={() => {
              setStep('input');
              setAmount('');
              setIban('');
            }}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl transition-colors"
          >
            Make Another Withdrawal
          </button>
        </motion.div>
      )}
    </div>
  );
}
