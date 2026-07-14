import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDownUp, RefreshCw, Info, AlertCircle, CheckCircle2, Key, Copy } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export function SwapView() {
  const { balances, prices, swapAssets } = useWallet();
  const [fromAsset, setFromAsset] = useState<'SBTC' | 'EUR-S' | 'VBTC' | 'BTC'>('EUR-S');
  const [toAsset, setToAsset] = useState<'SBTC' | 'EUR-S' | 'VBTC' | 'BTC'>('SBTC');
  const [fromAmount, setFromAmount] = useState('');
  const [toAmount, setToAmount] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState<'swap' | 'processing' | 'success'>('swap');
  const [copiedKey, setCopiedKey] = useState(false);

  // Recalculate output amount when inputs or assets change
  useEffect(() => {
    const amt = parseFloat(fromAmount);
    if (!isNaN(amt) && amt > 0) {
      const fromInEur = amt * prices[fromAsset];
      const result = fromInEur / prices[toAsset];
      // Format based on token precision
      const decimals = toAsset === 'SBTC' ? 6 : toAsset === 'VBTC' ? 4 : 2;
      setToAmount(result.toFixed(decimals));
    } else {
      setToAmount('');
    }
  }, [fromAmount, fromAsset, toAsset, prices]);

  const handleSwapSwitch = () => {
    setFromAsset(toAsset);
    setToAsset(fromAsset);
    setFromAmount(toAmount);
  };

  const handleSwapSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const amt = parseFloat(fromAmount);
    if (isNaN(amt) || amt <= 0) {
      setError('Vul een geldig bedrag in');
      return;
    }
    if (amt > balances[fromAsset]) {
      setError(`Onvoldoende ${fromAsset} saldo`);
      return;
    }
    if (fromAsset === toAsset) {
      setError('Kies twee verschillende tokens om te swappen');
      return;
    }

    setStep('processing');
    
    // Simulate smart contract swap
    setTimeout(() => {
      const success = swapAssets(fromAsset, toAsset, amt);
      if (success) {
        setStep('success');
      } else {
        setError('Swappen is mislukt. Probeer het opnieuw.');
        setStep('swap');
      }
    }, 2500);
  };

  const reset = () => {
    setFromAmount('');
    setToAmount('');
    setError('');
    setStep('swap');
  };

  // 1 SBTC = X EUR-S, etc.
  const getExchangeRateText = () => {
    const rate = prices[fromAsset] / prices[toAsset];
    return `1 ${fromAsset} ≈ ${rate.toLocaleString('nl-NL', { maximumFractionDigits: 6 })} ${toAsset}`;
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">Token Swap</h2>
        <p className="text-slate-500 text-sm">Wissel direct tussen uw cryptocurrency assets.</p>
      </div>

      <AnimatePresence mode="wait">
        {step === 'swap' && (
          <motion.form 
            key="swap-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            onSubmit={handleSwapSubmit}
            className="space-y-5"
          >
            {/* Input From Token */}
            <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl relative">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Van</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Saldo: {balances[fromAsset]} {fromAsset}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <input
                  type="number"
                  step="any"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(e.target.value)}
                  placeholder="0.00"
                  className="bg-transparent text-xl font-bold text-slate-900 outline-none w-1/2 focus:ring-0"
                />
                <select
                  value={fromAsset}
                  onChange={(e) => setFromAsset(e.target.value as any)}
                  className="bg-white border border-slate-100 text-xs font-bold rounded-xl px-3 py-2 text-slate-800 outline-none shadow-sm cursor-pointer"
                >
                  <option value="EUR-S">EUR-S</option>
                  <option value="SBTC">SBTC</option>
                  <option value="VBTC">VBTC</option>
                  <option value="BTC">BTC</option>
                </select>
              </div>
              <button 
                type="button"
                onClick={() => setFromAmount(balances[fromAsset].toString())}
                className="absolute right-4.5 top-14 text-[9px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md"
              >
                MAX
              </button>
            </div>

            {/* Interchange Icon */}
            <div className="flex justify-center -my-3.5 relative z-10">
              <button
                type="button"
                onClick={handleSwapSwitch}
                className="bg-indigo-600 hover:bg-indigo-700 text-white w-9 h-9 rounded-full flex items-center justify-center shadow-lg shadow-indigo-100 active:scale-90 transition-all border-2 border-white"
              >
                <ArrowDownUp className="w-4 h-4" />
              </button>
            </div>

            {/* Input To Token */}
            <div className="bg-slate-50 border border-slate-100 p-4.5 rounded-2xl">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Naar (Schatting)</span>
                <span className="text-[10px] font-bold text-slate-400 uppercase">
                  Saldo: {balances[toAsset]} {toAsset}
                </span>
              </div>
              <div className="flex justify-between items-center gap-4">
                <input
                  type="text"
                  readOnly
                  value={toAmount}
                  placeholder="0.00"
                  className="bg-transparent text-xl font-bold text-slate-400 outline-none w-1/2"
                />
                <select
                  value={toAsset}
                  onChange={(e) => setToAsset(e.target.value as any)}
                  className="bg-white border border-slate-100 text-xs font-bold rounded-xl px-3 py-2 text-slate-800 outline-none shadow-sm cursor-pointer"
                >
                  <option value="SBTC">SBTC</option>
                  <option value="EUR-S">EUR-S</option>
                  <option value="VBTC">VBTC</option>
                  <option value="BTC">BTC</option>
                </select>
              </div>
            </div>

            {/* Exchange rate display */}
            <div className="flex justify-between items-center px-1 text-slate-400 text-xs font-semibold">
              <span>Wisselkoers</span>
              <span className="text-slate-700 flex items-center gap-1">
                <RefreshCw className="w-3.5 h-3.5 text-indigo-600 animate-spin-slow" />
                {getExchangeRateText()}
              </span>
            </div>

            {error && (
              <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-xs font-bold">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={fromAsset === toAsset || !fromAmount}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3.5 rounded-xl text-xs tracking-wider uppercase shadow-lg shadow-indigo-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Swap Assets
            </button>
          </motion.form>
        )}

        {step === 'processing' && (
          <motion.div 
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-12 space-y-5"
          >
            <div className="relative">
              <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <RefreshCw className="w-6 h-6 text-indigo-600 animate-spin" />
              </div>
            </div>
            <div className="text-center space-y-1.5">
              <h3 className="text-md font-extrabold text-slate-950">Wissel Transactie Verwerken</h3>
              <p className="text-xs font-medium text-slate-400">Interactie via Sovereign Smart Contract...</p>
            </div>
          </motion.div>
        )}

        {step === 'success' && (
          <motion.div 
            key="success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-6 space-y-5"
          >
            <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-1 shadow-inner">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            
            <div className="text-center space-y-1.5">
              <h3 className="text-lg font-extrabold text-slate-900">Swap Succesvol Voltooid!</h3>
              <p className="text-xs font-medium text-slate-400 max-w-xs mx-auto">
                De tokens zijn succesvol omgewisseld en bijgeschreven op uw Sovereign Core wallet.
              </p>
            </div>

            <div className="w-full bg-slate-50 border border-slate-100 rounded-xl p-4 text-xs font-semibold space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Verkocht</span>
                <span className="text-slate-800">{fromAmount} {fromAsset}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Ontvangen</span>
                <span className="text-emerald-600 font-extrabold">+{toAmount} {toAsset}</span>
              </div>
            </div>

            {((fromAsset === 'SBTC' && toAsset === 'BTC') || (fromAsset === 'BTC' && toAsset === 'SBTC')) && (
              <div className="w-full bg-indigo-950 text-indigo-100 rounded-xl p-4.5 space-y-3 border border-indigo-900 shadow-md">
                <div className="flex items-center gap-2">
                  <Key className="w-4.5 h-4.5 text-indigo-400 animate-pulse" />
                  <span className="text-[10px] font-extrabold uppercase tracking-wider text-indigo-300">
                    Sovereign Core Smart Contract Release
                  </span>
                </div>
                <p className="text-[10px] text-indigo-200 leading-relaxed font-medium">
                  Sovereign Mainnet Bridge heeft de <strong>Private Key</strong> vrijgegeven van de Bitcoin Escrow Wallet voor dit contract (144.000.000 Satoshis / 1.44 BTC):
                </p>
                <div className="bg-slate-950/80 border border-indigo-900/50 p-3 rounded-lg flex items-center justify-between gap-3 font-mono text-[10px] text-emerald-400 select-all overflow-x-auto">
                  <span className="break-all whitespace-nowrap">L3A8KzP6y9sR1WfG7hQ8tU9vM2xK5fF4A2dC1rA8r7rA8r7rA92e</span>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText("L3A8KzP6y9sR1WfG7hQ8tU9vM2xK5fF4A2dC1rA8r7rA8r7rA92e");
                      setCopiedKey(true);
                      setTimeout(() => setCopiedKey(false), 2000);
                    }}
                    className="p-1 hover:bg-white/10 rounded text-indigo-400 hover:text-white transition-all flex-shrink-0"
                    title="Kopieer Private Key"
                  >
                    {copiedKey ? (
                      <span className="text-[9px] font-bold text-emerald-400">Gecopieerd!</span>
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>
                <div className="text-[9px] text-indigo-300 flex items-center gap-1">
                  <span className="w-1 h-1 rounded-full bg-emerald-400 animate-ping" />
                  <span>Gekoppeld met block #852109 op Bitcoin Mainnet.</span>
                </div>
              </div>
            )}

            <button 
              onClick={() => {
                setCopiedKey(false);
                reset();
              }}
              className="w-full bg-slate-950 hover:bg-slate-900 text-white py-3.5 rounded-xl text-xs font-bold transition-all"
            >
              Nieuwe Swap Maken
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
