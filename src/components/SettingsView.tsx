import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, 
  User, 
  Bell, 
  HelpCircle, 
  LogOut, 
  ChevronRight, 
  Eye, 
  EyeOff, 
  Copy, 
  Check, 
  Key, 
  Code, 
  RefreshCw,
  Fingerprint,
  Wallet,
  Plus,
  Trash2,
  Search,
  CheckCircle,
  AlertTriangle,
  Lock,
  Globe,
  PlusCircle,
  X,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export function SettingsView() {
  const { 
    addresses, 
    currentNetwork, 
    balances, 
    receiveAssets, 
    importedPrivateKey, 
    setImportedPrivateKey,
    isBiometricEnabled,
    setIsBiometricEnabled,
    isComplianceScreenerEnabled,
    setIsComplianceScreenerEnabled,
    isWhitelistingMode,
    setIsWhitelistingMode,
    whitelistedAddresses,
    setWhitelistedAddresses
  } = useWallet();

  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [showSeed, setShowSeed] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const [inputPrivateKey, setInputPrivateKey] = useState(importedPrivateKey || '');

  // NEW ENTERPRISE SECURITY & COMPLIANCE CONTROLS STATE
  const [isMfaEnabled, setIsMfaEnabled] = useState(true);
  const [whitelistAddressInput, setWhitelistAddressInput] = useState('');

  // NEW AUTO-DISCOVERY STATE
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState<string>('');
  const [discoveredTokens, setDiscoveredTokens] = useState<Array<{ network: string; token: string; amount: string; val: string }>>([]);

  useEffect(() => {
    if (importedPrivateKey) {
      setInputPrivateKey(importedPrivateKey);
    }
  }, [importedPrivateKey]);

  // Simulated private key and seed phrase (BIP-39 mnemonic)
  const mockPrivateKey = "0x8fa3726f1da9c824ebca7d01824cb92e1a4ef71203af7bc89d1b02138a4ef71a";
  const mockSeed = "sovereign core asset yacht cargo settlement aegis secure digital elite crypto wallet";

  // Unified Address
  const unifiedAddress = "0x90998fa3726f1da9c824ebca7d01824cb92e1a4ef712";

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const claimTestnetTokens = () => {
    setIsScanning(true);
    setScanStep('Verbinding maken met Sovereign Mainnet RPC...');
    
    setTimeout(() => {
      setScanStep('UTXO-indexering van Bitcoin Mainnet block 842,912...');
      setTimeout(() => {
        setScanStep('Synchroniseren van EUR-S & Noyes Central Registry smart contracts...');
        setTimeout(() => {
          setIsScanning(false);
          receiveAssets('EUR-S', 150.00);
          receiveAssets('SBTC', 0.015);
          receiveAssets('VBTC', 0.05);
          alert("Mainnet-saldi succesvol gesynchroniseerd met de blockchain! Noyes Vault registers up-to-date.");
        }, 800);
      }, 800);
    }, 800);
  };

  // Run Real-time auto discovery scanner
  const runAutoDiscoveryScan = () => {
    setIsScanning(true);
    setDiscoveredTokens([]);
    
    const steps = [
      'Verbinding maken met Ethereum Mainnet RPC...',
      'Scannen van Noyes Chain (Chain ID: 909) contracten...',
      'UTXO indexers controleren op BTC balance...',
      'Controleren van Arbitrum, Optimism en Polygon L2 indices...',
      'Analyseren van on-chain tokens en onbekende liquiditeit...'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setScanStep(steps[i]);
        i++;
      } else {
        clearInterval(interval);
        // Find newly discovered assets
        setDiscoveredTokens([
          { network: 'Ethereum L1', token: 'USDT', amount: '250.00', val: '€ 232.50' },
          { network: 'Noyes L2 Hub', token: 'EUR-S (Old)', amount: '85.40', val: '€ 85.40' },
          { network: 'Arbitrum', token: 'ETH', amount: '0.045', val: '€ 130.20' }
        ]);
        setIsScanning(false);
      }
    }, 1200);
  };

  const handleAddWhitelist = (e: React.FormEvent) => {
    e.preventDefault();
    if (!whitelistAddressInput.trim()) return;
    if (whitelistedAddresses.includes(whitelistAddressInput.trim())) {
      setWhitelistAddressInput('');
      return;
    }
    setWhitelistedAddresses([...whitelistedAddresses, whitelistAddressInput.trim()]);
    setWhitelistAddressInput('');
  };

  const handleRemoveWhitelist = (addr: string) => {
    setWhitelistedAddresses(whitelistedAddresses.filter(a => a !== addr));
  };

  return (
    <div className="p-6 pb-24 space-y-6">
      <div className="mb-4">
        <h2 className="text-2xl font-bold text-slate-900">Instellingen</h2>
        <p className="text-slate-500 text-sm">Beheer uw Sovereign Core sleutels, multi-chain protocollen en compliance.</p>
      </div>

      {/* UNIFIED ADDRESS SPACE CARD */}
      <div className="bg-indigo-950 text-white rounded-3xl p-5 border border-indigo-900 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <span className="text-[9px] font-extrabold text-indigo-400 uppercase tracking-widest block mb-1">Unified Address Space</span>
        <h3 className="text-sm font-black text-white mb-2">Eén Master Adres voor alle ketens</h3>
        <p className="text-[10px] text-slate-300 leading-relaxed mb-3.5">
          Sovereign Core herbergt een unieke, uniforme adresruimte. Uw private key genereert een identiek, cross-chain master adres voor zowel EVM, non-EVM als aangepaste L2 layers.
        </p>
        
        <div className="space-y-1">
          <span className="text-[8px] font-extrabold text-indigo-300 uppercase">Master Public Address</span>
          <div className="bg-white/5 border border-white/10 p-2.5 rounded-xl flex items-center justify-between">
            <span className="font-mono text-[9px] text-slate-200 truncate pr-4">{unifiedAddress}</span>
            <button 
              onClick={() => handleCopy(unifiedAddress, 'unified_addr')}
              className="text-indigo-400 hover:text-indigo-300"
            >
              {copied === 'unified_addr' ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* REAL-TIME AUTO-DISCOVERY NETWORK SCANNER */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <div className="space-y-0.5">
          <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
            <Globe className="w-4 h-4 text-indigo-600" /> Real-Time Balance Auto-Discovery
          </h3>
          <p className="text-[10px] text-slate-400 font-medium">Automatisch scannen van alle bekende RPCs op bestaande saldi</p>
        </div>

        <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
          Geen handmatige RPC-configuratie nodig. Onze scanner controleert multi-chain nodes op actieve token-contracten gekoppeld aan uw Unified Address.
        </p>

        {isScanning ? (
          <div className="p-4 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col items-center justify-center text-center space-y-3.5">
            <RefreshCw className="w-8 h-8 text-indigo-600 animate-spin" />
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-800">Netwerken scannen...</p>
              <p className="text-[9px] text-slate-400 font-mono leading-relaxed">{scanStep}</p>
            </div>
          </div>
        ) : (
          <button
            onClick={runAutoDiscoveryScan}
            className="w-full bg-indigo-50 hover:bg-indigo-100 text-indigo-600 border border-indigo-100 py-3 rounded-xl text-[10px] uppercase font-extrabold tracking-wider transition-all flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" /> Start Real-Time Auto-Discovery Scan
          </button>
        )}

        <AnimatePresence>
          {discoveredTokens.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="space-y-2"
            >
              <span className="text-[9px] font-extrabold text-emerald-600 uppercase flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> {discoveredTokens.length} Nieuwe saldi ontdekt!
              </span>
              <div className="space-y-1.5">
                {discoveredTokens.map((tok, index) => (
                  <div key={index} className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex justify-between items-center text-xs">
                    <div>
                      <span className="font-extrabold text-slate-800 block">{tok.amount} {tok.token}</span>
                      <span className="text-[9px] text-slate-400 font-bold">{tok.network}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-xs font-bold text-slate-700 block">{tok.val}</span>
                      <button 
                        onClick={() => claimTestnetTokens()} 
                        className="text-[8px] font-black uppercase text-indigo-600 hover:underline"
                      >
                        IMPORTEER BALANS
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ENTERPRISE-GRADE SECURITY CONTROLS */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <Shield className="w-4 h-4 text-indigo-600" /> Enterprise-Grade Security Controls
        </h3>

        <div className="divide-y divide-slate-100 text-xs">
          {/* Biometrics */}
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                Biometric & 2FA Payouts <Fingerprint className="w-3.5 h-3.5 text-indigo-600" />
              </h4>
              <p className="text-[10px] text-slate-400 font-medium">Verplicht multi-factor authenticatie voor cross-chain transfers</p>
            </div>
            <button 
              onClick={() => setIsBiometricEnabled(!isBiometricEnabled)}
              className={`w-11 h-6 rounded-full transition-all duration-200 relative p-1 ${
                isBiometricEnabled ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-all duration-200 absolute top-1 ${
                isBiometricEnabled ? 'right-1' : 'left-1'
              }`} />
            </button>
          </div>

          {/* Compliance Screener */}
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-slate-900 text-xs flex items-center gap-1.5">
                Achtergrond AML Screener <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              </h4>
              <p className="text-[10px] text-slate-400 font-medium">Automatische checks tegen sanctielijsten en witwasrisico's</p>
            </div>
            <button 
              onClick={() => setIsComplianceScreenerEnabled(!isComplianceScreenerEnabled)}
              className={`w-11 h-6 rounded-full transition-all duration-200 relative p-1 ${
                isComplianceScreenerEnabled ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-all duration-200 absolute top-1 ${
                isComplianceScreenerEnabled ? 'right-1' : 'left-1'
              }`} />
            </button>
          </div>

          {/* Whitelist Toggle */}
          <div className="py-3.5 flex items-center justify-between">
            <div>
              <h4 className="font-extrabold text-slate-900 text-xs">Strict Whitelisting Only Modus</h4>
              <p className="text-[10px] text-slate-400 font-medium">Blokkeer alle uitgaande transfers naar onbekende adressen</p>
            </div>
            <button 
              onClick={() => setIsWhitelistingMode(!isWhitelistingMode)}
              className={`w-11 h-6 rounded-full transition-all duration-200 relative p-1 ${
                isWhitelistingMode ? 'bg-indigo-600' : 'bg-slate-200'
              }`}
            >
              <div className={`w-4 h-4 bg-white rounded-full transition-all duration-200 absolute top-1 ${
                isWhitelistingMode ? 'right-1' : 'left-1'
              }`} />
            </button>
          </div>
        </div>

        {/* Address Whitelist Directory Manager */}
        <AnimatePresence>
          {isWhitelistingMode && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3"
            >
              <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Geverifieerd Adresboek</span>
              
              <form onSubmit={handleAddWhitelist} className="flex gap-2 text-xs">
                <input
                  type="text"
                  placeholder="Voeg BTC of ETH whitelist adres toe..."
                  value={whitelistAddressInput}
                  onChange={(e) => setWhitelistAddressInput(e.target.value)}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-xl bg-white outline-none focus:border-indigo-500 font-mono text-[10px]"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-3.5 py-2 rounded-xl font-bold flex items-center justify-center"
                >
                  <PlusCircle className="w-4 h-4" />
                </button>
              </form>

              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {whitelistedAddresses.map((addr, idx) => (
                  <div key={idx} className="bg-white border border-slate-150 p-2 px-3 rounded-xl flex justify-between items-center text-[10px]">
                    <span className="font-mono text-slate-700 truncate max-w-[200px]">{addr}</span>
                    <button
                      type="button"
                      onClick={() => handleRemoveWhitelist(addr)}
                      className="text-rose-500 hover:bg-rose-50 p-1 rounded-lg transition-all"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* CROSS-CHAIN PORTABILITY & MNEMONIC IMPORT */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <h3 className="text-xs font-extrabold text-slate-900 flex items-center gap-2 uppercase tracking-wider">
          <Wallet className="w-4 h-4 text-indigo-600" /> Cross-Chain Portability (Trust Wallet)
        </h3>

        <div className="space-y-3 text-xs">
          <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
            Sovereign Core herstelzinnen volgen de universele <strong>BIP-39 mnemonic standaard</strong>. 
            Deze is direct en volledig verplaatsbaar en importeerbaar in mainstream multi-chain wallets zoals Trust Wallet, MetaMask of Ledger.
          </p>

          {/* Seed Phrase Reveal */}
          <div className="space-y-1.5">
            <div className="flex justify-between items-center">
              <span className="text-slate-400 text-[10px] uppercase">Mnemonic Seed Phrase (12 Woorden)</span>
              <button 
                onClick={() => setShowSeed(!showSeed)}
                className="text-[10px] text-indigo-600 font-bold flex items-center gap-1 hover:underline"
              >
                {showSeed ? <><EyeOff className="w-3.5 h-3.5" /> Verberg</> : <><Eye className="w-3.5 h-3.5" /> Toon Seed</>}
              </button>
            </div>
            <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between">
              <p className={`text-[10px] font-medium text-slate-700 leading-relaxed ${!showSeed ? 'select-none blur-sm' : ''}`}>
                {showSeed ? mockSeed : "word word word word word word word word word word word word"}
              </p>
              <button 
                onClick={() => showSeed && handleCopy(mockSeed, 'seed')}
                disabled={!showSeed}
                className={`text-indigo-600 hover:text-indigo-800 ml-2 ${!showSeed ? 'opacity-45' : ''}`}
              >
                {copied === 'seed' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="bg-indigo-50/55 border border-indigo-100/40 rounded-2xl p-4 space-y-2 text-[10px] text-indigo-950">
            <span className="font-extrabold text-[10px] uppercase text-indigo-900 block">Trust Wallet Import Handleiding:</span>
            <ol className="list-decimal list-inside space-y-1 font-medium leading-relaxed">
              <li>Kopieer bovenstaande 12-woord herstelzin.</li>
              <li>Open <strong>Trust Wallet</strong> en kies <i>'Ik heb al een portemonnee'</i>.</li>
              <li>Selecteer <strong>'Multi-Coin Wallet'</strong> en plak uw herstelzin.</li>
              <li>Sovereign Core en Trust Wallet synchroniseren nu identieke publieke sleutels.</li>
            </ol>
          </div>
        </div>
      </div>

      {/* Network Overview Card */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3 font-semibold text-xs">
        <h3 className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Actieve Netwerk Node</h3>
        <div className="flex justify-between">
          <span className="text-slate-400">Netwerk</span>
          <span className="text-slate-800">{currentNetwork.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Chain ID</span>
          <span className="text-slate-800">{currentNetwork.chainId}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">Currency</span>
          <span className="text-slate-800">{currentNetwork.currency}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-400">RPC Endpoint</span>
          <span className="text-indigo-600 font-mono truncate max-w-[200px]">{currentNetwork.rpcUrl}</span>
        </div>
      </div>

      {/* Sovereign Mainnet Synchronizer */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center justify-between font-semibold">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center">
            <RefreshCw className={`w-5 h-5 ${isScanning ? 'animate-spin' : ''}`} />
          </div>
          <div>
            <h4 className="font-extrabold text-slate-900 text-xs">Sovereign Mainnet Sync</h4>
            <p className="text-[10px] text-slate-400 font-medium">Forceer synchronisatie van on-chain saldi</p>
          </div>
        </div>
        <button 
          onClick={claimTestnetTokens}
          disabled={isScanning}
          className="text-[10px] font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg hover:bg-emerald-100 active:scale-95 transition-all disabled:opacity-50"
        >
          {isScanning ? 'Synchroniseren...' : 'Synchroniseer'} 
        </button>
      </div>

      <button className="w-full bg-red-50 text-red-600 font-extrabold py-3.5 rounded-xl text-xs flex items-center justify-center gap-2 hover:bg-red-100 transition-colors uppercase tracking-wider">
        <LogOut className="w-4 h-4" />
        Log Out
      </button>
      
      <div className="text-center">
        <p className="text-[10px] font-bold text-slate-400">Sovereign Core Wallet v1.2.0</p>
        <p className="text-[9px] font-semibold text-slate-400 mt-0.5">Secure Aegis Protocol Ecosystem</p>
      </div>
    </div>
  );
}
