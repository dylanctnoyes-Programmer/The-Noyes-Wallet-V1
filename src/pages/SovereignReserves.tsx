import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ShieldCheck, 
  Coins, 
  ArrowUpRight, 
  ArrowDownRight, 
  Database, 
  Layers, 
  Zap, 
  FileText, 
  Check, 
  AlertCircle, 
  RefreshCw, 
  Lock,
  Compass,
  TrendingUp
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export function SovereignReserves() {
  const { balances, prices, receiveAssets, sendAssets } = useWallet();

  // Fictional reserve stats
  const [reserves, setReserves] = useState({
    sbtcReserve: 15420.50,
    eursReserve: 12500000.00,
    vbtcReserve: 25000.00,
    totalCollateralValue: 1042308500.00,
    backingRatio: 122.4, // percent
  });

  const [activePools, setActivePools] = useState([
    { id: 'pool-1', pair: 'SBTC / EUR-S', liquidity: '€ 14,209,481', apr: '8.4%', volume24h: '€ 850,000' },
    { id: 'pool-2', pair: 'VBTC / SBTC', liquidity: '€ 4,120,000', apr: '12.5%', volume24h: '€ 120,000' },
  ]);

  // Mint / Burn state
  const [mintAsset, setMintAsset] = useState<'SBTC' | 'EUR-S'>('EUR-S');
  const [mintAmount, setMintAmount] = useState('');
  const [mintAction, setMintAction] = useState<'mint' | 'burn'>('mint');
  const [mintLoading, setMintLoading] = useState(false);
  const [mintSuccess, setMintSuccess] = useState(false);
  const [mintTxHash, setMintTxHash] = useState('');

  // Proof of Reserve State
  const [porLoading, setPorLoading] = useState(false);
  const [porProof, setPorProof] = useState<any>(null);

  const handleMintBurn = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(mintAmount);
    if (isNaN(amount) || amount <= 0) {
      alert('Voer een geldige hoeveelheid in');
      return;
    }

    setMintLoading(true);
    setMintSuccess(false);

    setTimeout(() => {
      if (mintAction === 'mint') {
        // Add funds to user wallet as sovereign creator simulation
        receiveAssets(mintAsset, amount);
        setReserves(prev => ({
          ...prev,
          sbtcReserve: mintAsset === 'SBTC' ? prev.sbtcReserve + amount : prev.sbtcReserve,
          eursReserve: mintAsset === 'EUR-S' ? prev.eursReserve + amount : prev.eursReserve,
          totalCollateralValue: prev.totalCollateralValue + (amount * (mintAsset === 'SBTC' ? prices.SBTC : 1))
        }));
      } else {
        // Deduct funds
        if (balances[mintAsset] < amount) {
          alert(`Onvoldoende ${mintAsset} om te burnen.`);
          setMintLoading(false);
          return;
        }
        sendAssets(mintAsset, amount, 'Sovereign Treasury (Burn Event)');
        setReserves(prev => ({
          ...prev,
          sbtcReserve: mintAsset === 'SBTC' ? Math.max(0, prev.sbtcReserve - amount) : prev.sbtcReserve,
          eursReserve: mintAsset === 'EUR-S' ? Math.max(0, prev.eursReserve - amount) : prev.eursReserve,
          totalCollateralValue: prev.totalCollateralValue - (amount * (mintAsset === 'SBTC' ? prices.SBTC : 1))
        }));
      }

      setMintTxHash('0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join(''));
      setMintLoading(false);
      setMintSuccess(true);
      setMintAmount('');
      setTimeout(() => setMintSuccess(false), 5000);
    }, 2000);
  };

  const verifyProofOfReserve = () => {
    setPorLoading(true);
    setPorProof(null);

    setTimeout(() => {
      const generatedProof = {
        timestamp: new Date().toISOString(),
        merkleRoot: '0x3ea79b3917ef2f019fce97018c144e01924ef7a89db01b1b01c37910fae120d5',
        totalAssets: `€ ${reserves.totalCollateralValue.toLocaleString('nl-NL', { maximumFractionDigits: 0 })}`,
        liabilities: '€ 851,204,900',
        surplusRatio: `${reserves.backingRatio}%`,
        status: 'VERIFIED_OK',
        signature: 'SIG_ED25519_NOYES_ORACLE_8fa3726f1da9c824ebca7d018'
      };
      setPorProof(generatedProof);
      setPorLoading(false);
    }, 1500);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Reserve Header */}
      <div className="mb-2">
        <h2 className="text-2xl font-bold text-slate-900">Sovereign Reserve</h2>
        <p className="text-slate-500 text-sm">Beheer en auditeer institutionele tokenreserves en collateral pools.</p>
      </div>

      {/* Sovereign Reserve Overview */}
      <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-900 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-28 h-28 bg-indigo-500/20 blur-2xl rounded-full" />
        <span className="text-[9px] font-extrabold text-indigo-400 uppercase tracking-widest block mb-1">Reserve Status & Ratio</span>
        
        <div className="flex justify-between items-end mb-4">
          <div>
            <span className="text-xs text-slate-400 font-bold block">Totale Onderpands Waarde (TVL)</span>
            <span className="text-2xl font-black font-mono tracking-tight text-white">
              € {reserves.totalCollateralValue.toLocaleString('nl-NL', { maximumFractionDigits: 2 })}
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 font-bold block">Dekkingsgraad</span>
            <span className="text-lg font-black font-mono text-emerald-400">{reserves.backingRatio}%</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2.5 pt-4 border-t border-white/5">
          <div className="bg-white/5 rounded-xl p-2.5 text-center">
            <span className="block text-[8px] font-extrabold text-slate-400 uppercase">SBTC Pool</span>
            <span className="text-xs font-mono font-bold block mt-0.5">{reserves.sbtcReserve.toLocaleString()}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-2.5 text-center">
            <span className="block text-[8px] font-extrabold text-slate-400 uppercase">EUR-S Pool</span>
            <span className="text-xs font-mono font-bold block mt-0.5">€ {reserves.eursReserve.toLocaleString()}</span>
          </div>
          <div className="bg-white/5 rounded-xl p-2.5 text-center">
            <span className="block text-[8px] font-extrabold text-slate-400 uppercase">VBTC Pool</span>
            <span className="text-xs font-mono font-bold block mt-0.5">{reserves.vbtcReserve.toLocaleString()}</span>
          </div>
        </div>
      </div>

      {/* Proof of Reserve Audit tool */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <div className="flex justify-between items-center">
          <div className="space-y-0.5">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Proof of Reserve (PoR)
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Cryptografische audit van de blockchain reserves</p>
          </div>
          <button
            onClick={verifyProofOfReserve}
            disabled={porLoading}
            className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-3 py-1.5 rounded-xl transition-all"
          >
            {porLoading ? 'AUDITEREN...' : 'GENEREREN'}
          </button>
        </div>

        <AnimatePresence>
          {porProof && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-950 border border-slate-900 text-slate-300 rounded-2xl p-4.5 space-y-3 font-mono text-[10px]"
            >
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-emerald-400 font-black flex items-center gap-1.5 text-[9px] tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> Cryptografisch Geverifieerd
                </span>
                <span className="text-slate-500 text-[8px]">{porProof.timestamp}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <span className="text-slate-500 text-[8px] block font-bold">RESERVE ACTIVA</span>
                  <span className="text-white font-bold">{porProof.totalAssets}</span>
                </div>
                <div>
                  <span className="text-slate-500 text-[8px] block font-bold">UITSTAANDE LIABILITIES</span>
                  <span className="text-white font-bold">{porProof.liabilities}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-500 text-[8px] block font-bold">SURPLUS DEKKINGS RATIO</span>
                <span className="text-emerald-400 font-bold">{porProof.surplusRatio} (Collateralized)</span>
              </div>
              <div>
                <span className="text-slate-500 text-[8px] block font-bold">MERKLE ROOT</span>
                <span className="text-indigo-400 text-[8px] break-all block">{porProof.merkleRoot}</span>
              </div>
              <div>
                <span className="text-slate-500 text-[8px] block font-bold">VALIDATOR HANDTEKENING</span>
                <span className="text-slate-400 text-[8px] break-all block">{porProof.signature}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Multi-Chain Mint / Burn Controller */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <div className="space-y-0.5">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <Coins className="w-4 h-4 text-indigo-600" /> Multi-Chain Mint & Burn Protocol
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">Controleer en beheer de token supply in omloop</p>
        </div>

        <form onSubmit={handleMintBurn} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMintAction('mint')}
              className={`py-2 rounded-xl font-bold tracking-wider uppercase text-[10px] flex items-center justify-center gap-1.5 transition-all ${
                mintAction === 'mint' 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'bg-slate-50 text-slate-600 border border-slate-100'
              }`}
            >
              <ArrowUpRight className="w-4 h-4" /> MINT SUPPLY
            </button>
            <button
              type="button"
              onClick={() => setMintAction('burn')}
              className={`py-2 rounded-xl font-bold tracking-wider uppercase text-[10px] flex items-center justify-center gap-1.5 transition-all ${
                mintAction === 'burn' 
                  ? 'bg-rose-600 text-white shadow-md' 
                  : 'bg-slate-50 text-slate-600 border border-slate-100'
              }`}
            >
              <ArrowDownRight className="w-4 h-4" /> BURN SUPPLY
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-[9px] font-bold text-slate-400 uppercase">Target Asset</label>
              <select
                value={mintAsset}
                onChange={(e: any) => setMintAsset(e.target.value)}
                className="w-full px-3 py-2 border border-slate-100 bg-slate-50 rounded-xl outline-none focus:bg-white focus:border-indigo-500 font-semibold"
              >
                <option value="EUR-S">Sovereign Euro (EUR-S)</option>
                <option value="SBTC">Sovereign Bitcoin (SBTC)</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="block text-[9px] font-bold text-slate-400 uppercase">Hoeveelheid</label>
              <input
                type="number"
                step="any"
                placeholder="0.00"
                value={mintAmount}
                onChange={(e) => setMintAmount(e.target.value)}
                className="w-full px-3 py-2 border border-slate-100 bg-slate-50 rounded-xl outline-none focus:bg-white focus:border-indigo-500 font-bold"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={mintLoading}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-wider transition-all flex items-center justify-center gap-2"
          >
            {mintLoading ? (
              <><RefreshCw className="w-3.5 h-3.5 animate-spin" /> VERWERKEN IN TREASURY...</>
            ) : (
              <span> Treasury {mintAction === 'mint' ? 'Mint' : 'Burn'} Initiëren</span>
            )}
          </button>
        </form>

        <AnimatePresence>
          {mintSuccess && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3.5 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2 text-[10px]"
            >
              <div className="flex items-center gap-1.5 text-emerald-800 font-bold">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>Treasury {mintAction === 'mint' ? 'Mint' : 'Burn'} Succesvol Voltooid!</span>
              </div>
              <p className="text-emerald-600 leading-relaxed font-medium">
                Sovereign reserves zijn bijgewerkt op de Noyes Bridge. De transactie is gemined door validators.
              </p>
              <div className="bg-white border border-slate-100 p-2 rounded-lg break-all font-mono text-[8px] text-slate-500">
                TXID: {mintTxHash}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Liquidity Pools monitoring */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <div className="space-y-0.5">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-indigo-600" /> Gekoppelde Liquidity Pools
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">Sovereign AMM liquiditeit en handelsvolume stats</p>
        </div>

        <div className="space-y-2.5">
          {activePools.map((pool) => (
            <div 
              key={pool.id}
              className="p-3 bg-slate-50 border border-slate-100 rounded-2xl flex items-center justify-between"
            >
              <div className="space-y-1">
                <span className="text-xs font-black text-slate-800 block">{pool.pair}</span>
                <div className="flex items-center gap-3 text-[9px] text-slate-400 font-bold">
                  <span>Pool TVL: {pool.liquidity}</span>
                  <span>Volume: {pool.volume24h}</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-extrabold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-xl">
                  {pool.apr} APR
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
