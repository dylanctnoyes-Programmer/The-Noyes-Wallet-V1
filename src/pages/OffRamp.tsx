import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Building2, ArrowRight, AlertCircle, CheckCircle2, Info, Loader2, Landmark } from 'lucide-react';

export function OffRamp() {
  const [step, setStep] = useState<'input' | 'confirm' | 'processing' | 'success'>('input');
  const [formData, setFormData] = useState({
    iban: '',
    name: '',
    amount: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (formData.iban && formData.name && formData.amount) {
      setStep('confirm');
    }
  };

  const handleConfirm = () => {
    setStep('processing');
    // Simulate processing time
    setTimeout(() => {
      setStep('success');
    }, 3000);
  };

  const reset = () => {
    setFormData({ iban: '', name: '', amount: '' });
    setStep('input');
  };

  const fee = parseFloat(formData.amount || '0') * 0.015; // 1.5% fee
  const total = parseFloat(formData.amount || '0') - fee;

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-900">IBAN Off-ramp</h1>
        <p className="text-slate-500 text-sm">Convert EUR-S to Fiat Euro and send to bank.</p>
      </div>

      <AnimatePresence mode="wait">
        {step === 'input' && (
          <motion.div 
            key="input"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 flex gap-3">
              <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-blue-700">
                Standard SEPA transfers take 1-2 business days. Instant SEPA is supported for eligible banks.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Beneficiary Name</label>
                <input 
                  type="text" 
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">IBAN Number</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-3.5 w-5 h-5 text-slate-400" />
                  <input 
                    type="text" 
                    name="iban"
                    value={formData.iban}
                    onChange={handleInputChange}
                    placeholder="DE89 3704 0044 0532 0130 00"
                    className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all font-mono uppercase"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Amount (EUR-S)</label>
                <div className="relative">
                  <span className="absolute left-4 top-3.5 text-slate-500 font-medium">€</span>
                  <input 
                    type="number" 
                    name="amount"
                    value={formData.amount}
                    onChange={handleInputChange}
                    placeholder="0.00"
                    className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none transition-all text-lg font-medium"
                  />
                  <div className="absolute right-4 top-3.5 text-xs font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">EUR-S</div>
                </div>
                <div className="flex justify-between mt-2 text-xs text-slate-500">
                  <span>Available: € 4,209.50</span>
                  <button className="text-indigo-600 font-medium">Max</button>
                </div>
              </div>
            </div>

            <button 
              onClick={handleNext}
              disabled={!formData.iban || !formData.name || !formData.amount}
              className="w-full bg-indigo-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              Review Withdrawal <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        )}

        {step === 'confirm' && (
          <motion.div 
            key="confirm"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-6"
          >
            <div className="bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-bold text-slate-900 border-b border-slate-100 pb-4">Transaction Summary</h3>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-500 text-sm">Send Amount</span>
                <span className="font-medium text-slate-900">€ {parseFloat(formData.amount).toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center py-2">
                <span className="text-slate-500 text-sm">Network Fee (1.5%)</span>
                <span className="font-medium text-red-500">- € {fee.toFixed(2)}</span>
              </div>
              
              <div className="flex justify-between items-center py-2 border-t border-slate-100 pt-4">
                <span className="text-slate-900 font-bold">You Receive</span>
                <span className="font-bold text-xl text-indigo-600">€ {total.toFixed(2)}</span>
              </div>
            </div>

            <div className="bg-slate-50 rounded-xl p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">To IBAN</span>
                <span className="text-sm font-mono font-medium text-slate-900">{formData.iban}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Recipient</span>
                <span className="text-sm font-medium text-slate-900">{formData.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-xs text-slate-500 uppercase tracking-wider">Est. Arrival</span>
                <span className="text-sm font-medium text-green-600">1-2 Business Days</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button 
                onClick={() => setStep('input')}
                className="flex-1 bg-white text-slate-700 border border-slate-200 py-3 rounded-xl font-medium hover:bg-slate-50 transition-colors"
              >
                Back
              </button>
              <button 
                onClick={handleConfirm}
                className="flex-[2] bg-indigo-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all"
              >
                Confirm Withdrawal
              </button>
            </div>
          </motion.div>
        )}

        {step === 'processing' && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-12 space-y-6"
          >
            <div className="relative">
              <div className="w-20 h-20 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Landmark className="w-8 h-8 text-indigo-600" />
              </div>
            </div>
            <div className="text-center space-y-2">
              <h3 className="text-xl font-bold text-slate-900">Processing Withdrawal</h3>
              <p className="text-slate-500">Connecting to SEPA Gateway...</p>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-8 space-y-6"
          >
            <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-2">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            
            <div className="text-center space-y-2">
              <h3 className="text-2xl font-bold text-slate-900">Withdrawal Initiated</h3>
              <p className="text-slate-500 max-w-xs mx-auto">
                Your funds are on the way. You will receive an email confirmation shortly.
              </p>
            </div>

            <div className="w-full bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex justify-between items-center mb-2">
                <span className="text-xs text-slate-500">Transaction ID</span>
                <span className="text-xs font-mono text-slate-900">0x7f...3a92</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs text-slate-500">Status</span>
                <span className="text-xs font-bold text-orange-500 bg-orange-50 px-2 py-0.5 rounded-full">Pending Bank Processing</span>
              </div>
            </div>

            <button 
              onClick={reset}
              className="w-full bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-slate-800 transition-all"
            >
              Return to Wallet
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
