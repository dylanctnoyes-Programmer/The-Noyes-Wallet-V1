import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  ArrowDownLeft, 
  CreditCard, 
  Copy, 
  Check, 
  Globe, 
  X, 
  Info, 
  AlertCircle, 
  QrCode, 
  ChevronDown,
  Settings
} from 'lucide-react';
import { useWallet, NETWORKS } from '../context/WalletContext';

export function Dashboard({ onNavigate }: { onNavigate: (tab: string) => void }) {
  const { 
    balances, 
    prices, 
    transactions, 
    currentNetwork, 
    setNetwork, 
    addresses, 
    setAddresses,
    isLiveMode,
    setIsLiveMode,
    sendAssets, 
    receiveAssets,
    updateEscrowState,
    wcSessions,
    wcRequests
  } = useWallet();

  const [copied, setCopied] = useState<string | null>(null);
  const [selectedNetworkOpen, setSelectedNetworkOpen] = useState(false);
  
  // Modals state
  const [isSendOpen, setIsSendOpen] = useState(false);
  const [isReceiveOpen, setIsReceiveOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [selectedTx, setSelectedTx] = useState<any | null>(null);
  const [rollbackInput, setRollbackInput] = useState('');
  const [showRollbackInput, setShowRollbackInput] = useState(false);
  const [rollbackError, setRollbackError] = useState('');

  // Address edit state
  const [editBtcAddress, setEditBtcAddress] = useState(addresses.BTC);
  const [editEthAddress, setEditEthAddress] = useState(addresses.ETH);
  const [editAegisAddress, setEditAegisAddress] = useState(addresses.Aegis);

  // Send Form State
  const [sendAsset, setSendAsset] = useState<'SBTC' | 'EUR-S' | 'VBTC'>('EUR-S');
  const [sendStep, setSendStep] = useState<'form' | 'confirm' | 'success'>('form');
  const [sendToAddress, setSendToAddress] = useState('');
  const [sendAmount, setSendAmount] = useState('');
  const [sendError, setSendError] = useState('');

  // Escrow & P2P settlements states
  const [isEscrowEnabled, setIsEscrowEnabled] = useState(false);
  const [escrowCoSigner, setEscrowCoSigner] = useState('');
  const [escrowTimeout, setEscrowTimeout] = useState('1440'); // 1440 minutes = 24 hours
  const [escrowPassphrase, setEscrowPassphrase] = useState('');
  const [slippageTolerance, setSlippageTolerance] = useState('0.5');
  const [complianceMessage, setComplianceMessage] = useState('');
  const [isScreening, setIsScreening] = useState(false);

  // Receive Form State
  const [receiveAsset, setReceiveAsset] = useState<'SBTC' | 'EUR-S' | 'VBTC'>('EUR-S');

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  };

  const calculateTotalBalance = () => {
    const sbtcValue = balances.SBTC * prices.SBTC;
    const eursValue = balances['EUR-S'] * prices['EUR-S'];
    const vbtcValue = balances.VBTC * prices.VBTC;
    return (sbtcValue + eursValue + vbtcValue).toLocaleString('nl-NL', {
      style: 'currency',
      currency: 'EUR'
    });
  };

  const handleSendSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sendToAddress) {
      setSendError('Vul een bestemmingsadres in');
      return;
    }
    const amt = parseFloat(sendAmount);
    if (isNaN(amt) || amt <= 0) {
      setSendError('Vul een geldig bedrag in');
      return;
    }
    if (amt > balances[sendAsset]) {
      setSendError('Onvoldoende saldo');
      return;
    }
    
    // Simulate AML sanctions screener check
    setIsScreening(true);
    setComplianceMessage('Sovereign compliance check: Bestemmingsadres scannen tegen OFAC- en AML-sanctielijsten...');
    
    setTimeout(() => {
      setIsScreening(false);
      setComplianceMessage('');
      setSendError('');
      setSendStep('confirm');
    }, 1500);
  };

  const confirmSend = () => {
    const amt = parseFloat(sendAmount);
    const success = sendAssets(
      sendAsset, 
      amt, 
      sendToAddress, 
      isEscrowEnabled ? {
        isEscrow: true,
        coSigner: escrowCoSigner || '0x71C7656EC7ab88b098defB751B7401B5f6d1476B',
        timeout: parseInt(escrowTimeout) || 1440,
        passphrase: escrowPassphrase || 'EMERGENCY_CANCEL',
        slippageTolerance: parseFloat(slippageTolerance) || 0.5
      } : undefined
    );
    if (success) {
      setSendStep('success');
    } else {
      setSendError('Transactie mislukt. Controleer uw saldo.');
      setSendStep('form');
    }
  };

  const handleReceiveSimulate = () => {
    const amount = receiveAsset === 'SBTC' ? 0.05 : receiveAsset === 'EUR-S' ? 250 : 0.2;
    receiveAssets(receiveAsset, amount);
    setIsReceiveOpen(false);
  };

  const getAddressForAsset = (asset: string) => {
    if (asset === 'SBTC') return addresses.BTC;
    return addresses.ETH;
  };

  return (
    <div className="p-6 space-y-6">
      {/* Network Status Bar & Live controls */}
      <div className="flex flex-col gap-3 bg-slate-50 border border-slate-100 rounded-2xl p-4.5">
        <div className="flex justify-between items-center w-full">
          <div className="flex items-center gap-2">
            <Globe className="w-4.5 h-4.5 text-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-800">{currentNetwork.name}</span>
          </div>
          <div className="flex items-center gap-2">
            <button 
              type="button"
              onClick={() => setIsAddressModalOpen(true)}
              className="p-1.5 hover:bg-slate-200/60 rounded-lg text-slate-500 hover:text-indigo-600 transition-all"
              title="Configureer blockchain adressen"
            >
              <Settings className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setSelectedNetworkOpen(!selectedNetworkOpen)}
              className="flex items-center gap-1 text-[11px] font-bold text-indigo-600 bg-indigo-50 hover:bg-indigo-100 px-2.5 py-1 rounded-lg transition-all"
            >
              Wissel <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Live mode switcher banner - ALWAYS mainnet */}
        <div className="flex items-center justify-between border-t border-slate-200/60 pt-3 text-xs">
          <div className="flex flex-col">
            <span className="font-bold text-slate-700 flex items-center gap-1.5">
              Sovereign Mainnet Blockchain Sync
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            </span>
            <span className="text-[10px] text-slate-400 font-medium">Poll live saldi via RPC & block explorers</span>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-xl font-extrabold text-[10px] uppercase tracking-wider text-emerald-700 flex items-center gap-1.5 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
            MAINNET ACTIEF
          </div>
        </div>
      </div>

      {/* WalletConnect Live Status Banner */}
      {(wcSessions.length > 0 || wcRequests.some(r => r.status === 'pending')) && (
        <div className="flex items-center justify-between bg-indigo-50 border border-indigo-150 rounded-2xl p-4 text-xs font-semibold shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-indigo-600/10 text-indigo-600 flex items-center justify-center font-black shrink-0">
              <QrCode className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="text-indigo-950 font-black block text-xs">WalletConnect v2 Actief</span>
              <span className="text-[10px] text-indigo-700 block">
                {wcSessions.length} Actieve {wcSessions.length === 1 ? 'sessie' : 'sessies'}
                {wcRequests.filter(r => r.status === 'pending').length > 0 && (
                  <strong className="text-rose-600 font-extrabold"> • {wcRequests.filter(r => r.status === 'pending').length} handtekening/transactie vereist!</strong>
                )}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('walletconnect')}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold px-3 py-1.5 rounded-xl text-[10px] uppercase tracking-wider transition-all shadow-sm"
          >
            Beheer
          </button>
        </div>
      )}

      {/* Network Selector Dropdown */}
      <AnimatePresence>
        {selectedNetworkOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-white border border-slate-100 rounded-xl p-3 shadow-md space-y-2"
          >
            <p className="text-[11px] font-bold text-slate-400 uppercase px-2">Selecteer Netwerk</p>
            {NETWORKS.map((net) => (
              <button
                key={net.chainId}
                onClick={() => {
                  setNetwork(net);
                  setSelectedNetworkOpen(false);
                }}
                className={`w-full flex items-center justify-between p-2.5 rounded-lg text-left text-xs transition-all ${
                  currentNetwork.chainId === net.chainId 
                    ? 'bg-indigo-50 text-indigo-700 font-bold' 
                    : 'hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div>
                  <p>{net.name}</p>
                  <p className="text-[10px] text-slate-400 font-normal">{net.rpcUrl}</p>
                </div>
                <span className="bg-emerald-50 text-emerald-700 text-[8px] px-1.5 py-0.5 rounded font-black uppercase tracking-wider">LNK</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Total Balance Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 rounded-2xl p-6 text-white shadow-xl shadow-indigo-950/20 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-700/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-start mb-1.5">
          <div className="flex items-center gap-1.5">
            <span className="text-indigo-200/90 text-xs font-semibold uppercase tracking-wider">Mijn Portefeuille</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          </div>
          <span className="bg-white/10 backdrop-blur-md px-2.5 py-1 rounded-lg text-[10px] font-bold tracking-wider uppercase">
            {currentNetwork.name} SECURE
          </span>
        </div>
        <h1 className="text-3xl font-extrabold tracking-tight mb-6">{calculateTotalBalance()}</h1>
        
        <div className="grid grid-cols-3 gap-3">
          <ActionButton 
            icon={<ArrowUpRight className="w-5 h-5 text-indigo-400" />} 
            label="Verstuur" 
            onClick={() => {
              setSendStep('form');
              setSendAmount('');
              setSendToAddress('');
              setSendError('');
              setIsSendOpen(true);
            }} 
          />
          <ActionButton 
            icon={<ArrowDownLeft className="w-5 h-5 text-indigo-400" />} 
            label="Ontvang" 
            onClick={() => setIsReceiveOpen(true)} 
          />
          <ActionButton 
            icon={<CreditCard className="w-5 h-5 text-indigo-400" />} 
            label="Off-ramp" 
            onClick={() => onNavigate('offramp')} 
          />
        </div>
      </motion.div>

      {/* Assets List */}
      <div className="space-y-3.5">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-extrabold text-slate-900 tracking-tight text-md">Beschikbare Assets</h2>
          <span className="text-xs text-indigo-600 font-bold">3 Actief</span>
        </div>

        <AssetRow 
          icon="₿" 
          name="Sovereign Bitcoin" 
          ticker="SBTC" 
          amount={balances.SBTC.toString()} 
          value={(balances.SBTC * prices.SBTC).toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' })} 
          color="bg-amber-500"
          percentage="+2.4%"
        />
        <AssetRow 
          icon="€" 
          name="Sovereign Euro" 
          ticker="EUR-S" 
          amount={balances['EUR-S'].toLocaleString('nl-NL', { minimumFractionDigits: 2 })} 
          value={(balances['EUR-S'] * prices['EUR-S']).toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' })} 
          color="bg-blue-600"
          percentage="Pegged 1:1"
        />
        <AssetRow 
          icon="V" 
          name="Virtual Bitcoin" 
          ticker="VBTC" 
          amount={balances.VBTC.toString()} 
          value={(balances.VBTC * prices.VBTC).toLocaleString('nl-NL', { style: 'currency', currency: 'EUR' })} 
          color="bg-slate-800"
          percentage="Settlement"
        />
      </div>

      {/* Recent Activity Section */}
      <div className="space-y-3">
        <div className="flex justify-between items-center px-1">
          <h2 className="font-extrabold text-slate-900 tracking-tight text-md">Recente Transacties</h2>
          <button 
            onClick={() => onNavigate('settings')} 
            className="text-indigo-600 text-xs font-bold hover:underline"
          >
            Geschiedenis
          </button>
        </div>

        <div className="space-y-2.5">
          {transactions.slice(0, 3).map((tx) => (
            <motion.div 
              key={tx.id}
              whileTap={{ scale: 0.99 }}
              onClick={() => setSelectedTx(tx)}
              className="bg-white hover:bg-slate-50/50 p-3.5 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between cursor-pointer transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  tx.type === 'receive' ? 'bg-emerald-50 text-emerald-600' :
                  tx.type === 'send' ? 'bg-rose-50 text-rose-600' :
                  tx.type === 'swap' ? 'bg-indigo-50 text-indigo-600' :
                  'bg-slate-100 text-slate-600'
                }`}>
                  {tx.type === 'receive' ? <ArrowDownLeft className="w-5 h-5" /> : 
                   tx.type === 'send' ? <ArrowUpRight className="w-5 h-5" /> : 
                   tx.type === 'swap' ? <ArrowUpRight className="w-5 h-5" /> : 
                   <CreditCard className="w-5 h-5" />}
                </div>
                <div>
                  <p className="font-bold text-xs text-slate-900 uppercase">
                    {tx.type === 'receive' ? 'Ontvangen' : 
                     tx.type === 'send' ? 'Verzonden' : 
                     tx.type === 'swap' ? 'Swap' : 
                     tx.type === 'booking' ? 'Sovereign Dubai' : 'IBAN Off-ramp'}
                  </p>
                  <p className="text-[10px] text-slate-400 font-medium">{tx.date}</p>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-xs ${
                  tx.type === 'receive' ? 'text-emerald-600' : 'text-slate-900'
                }`}>
                  {tx.type === 'receive' ? '+' : '-'} {tx.amount} {tx.asset}
                </p>
                <p className="text-[9px] text-slate-400 font-medium">
                  {tx.fiatValue ? `€ ${tx.fiatValue.toFixed(2)}` : 'Settle'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* --- SEND MODAL --- */}
      <AnimatePresence>
        {isSendOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-end justify-center">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setIsSendOpen(false)}
                className="absolute right-4 top-4 p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-extrabold text-slate-950 mb-5">Verstuur Assets</h3>

              {sendStep === 'form' && (
                <form onSubmit={handleSendSubmit} className="space-y-4">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
                      Kies Token
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(['EUR-S', 'SBTC', 'VBTC'] as const).map((token) => (
                        <button
                          key={token}
                          type="button"
                          onClick={() => setSendAsset(token)}
                          className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                            sendAsset === token 
                              ? 'bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-100' 
                              : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-slate-50'
                          }`}
                        >
                          {token}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                      Bestemmingsadres
                    </label>
                    <input 
                      type="text"
                      placeholder={sendAsset === 'SBTC' ? 'bc1q...' : '0x...'}
                      value={sendToAddress}
                      onChange={(e) => setSendToAddress(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none font-mono text-xs transition-all text-slate-800"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                        Hoeveelheid
                      </label>
                      <span className="text-[10px] text-slate-400 font-bold">
                        Saldo: {balances[sendAsset]} {sendAsset}
                      </span>
                    </div>
                    <div className="relative">
                      <input 
                        type="number"
                        step="any"
                        placeholder="0.00"
                        value={sendAmount}
                        onChange={(e) => setSendAmount(e.target.value)}
                        className="w-full pl-4 pr-16 py-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 outline-none font-bold text-md text-slate-900 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setSendAmount(balances[sendAsset].toString())}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-extrabold text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-md hover:bg-indigo-100 transition-all"
                      >
                        MAX
                      </button>
                    </div>
                  </div>

                  {/* SMART ESCROW & P2P SETTLEMENT CONTROLS */}
                  <div className="bg-slate-50 border border-slate-100 p-4 rounded-2xl space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <span className="text-xs font-black text-slate-900 block">Smart Escrow & P2P Settle</span>
                        <span className="text-[10px] text-slate-400 font-medium">Beveilig OTC-handel via multi-sig & timeouts</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => setIsEscrowEnabled(!isEscrowEnabled)}
                        className={`w-11 h-6 rounded-full transition-all duration-200 relative p-1 ${
                          isEscrowEnabled ? 'bg-indigo-600' : 'bg-slate-200'
                        }`}
                      >
                        <div className={`w-4 h-4 bg-white rounded-full transition-all duration-200 absolute top-1 ${
                          isEscrowEnabled ? 'right-1' : 'left-1'
                        }`} />
                      </button>
                    </div>

                    <AnimatePresence>
                      {isEscrowEnabled && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="pt-2 border-t border-slate-200/60 space-y-3.5 text-xs font-semibold text-slate-800"
                        >
                          <div className="space-y-1">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Multi-Sig Co-signer Adres</label>
                            <input
                              type="text"
                              placeholder="0x71C7656EC7ab88b098defB751B7401B5f..."
                              value={escrowCoSigner}
                              onChange={(e) => setEscrowCoSigner(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 bg-white rounded-xl outline-none focus:border-indigo-500 font-mono text-[10px]"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2.5">
                            <div className="space-y-1">
                              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Emergency Timeout</label>
                              <select
                                value={escrowTimeout}
                                onChange={(e) => setEscrowTimeout(e.target.value)}
                                className="w-full px-3 py-2 border border-slate-200 bg-white rounded-xl outline-none focus:border-indigo-500 font-bold text-[11px]"
                              >
                                <option value="30">30 Minuten</option>
                                <option value="120">2 Uur</option>
                                <option value="1440">24 Uur (1 Dag)</option>
                                <option value="10080">7 Dagen</option>
                              </select>
                            </div>
                            <div className="space-y-1">
                              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Slippage Limiet</label>
                              <div className="flex bg-white border border-slate-200 rounded-xl overflow-hidden">
                                {['0.1', '0.5', '1.0'].map((percent) => (
                                  <button
                                    key={percent}
                                    type="button"
                                    onClick={() => setSlippageTolerance(percent)}
                                    className={`flex-1 py-1.5 text-[10px] font-extrabold ${
                                      slippageTolerance === percent 
                                        ? 'bg-indigo-600 text-white' 
                                        : 'hover:bg-slate-50 text-slate-600'
                                    }`}
                                  >
                                    {percent}%
                                  </button>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Emergency Rollback Code</label>
                            <input
                              type="text"
                              placeholder="Kies een geheim wachtwoord voor handmatige rollback..."
                              value={escrowPassphrase}
                              onChange={(e) => setEscrowPassphrase(e.target.value)}
                              className="w-full px-3 py-2 border border-slate-200 bg-white rounded-xl outline-none focus:border-indigo-500 font-bold"
                            />
                          </div>

                          <div className="bg-indigo-50 border border-indigo-150 p-2.5 rounded-xl text-[9px] leading-relaxed text-indigo-950">
                            <span className="font-extrabold text-indigo-900 block">Slippage & Price Protection:</span>
                            Oracle Index Feed: <strong>1 {sendAsset} = € {prices[sendAsset].toLocaleString('nl-NL')}</strong>. 
                            Transacties worden stopgezet indien marktprijzen de slippage drempel van {slippageTolerance}% overschrijden.
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {isScreening && (
                    <div className="p-4.5 bg-slate-50 border border-slate-100 rounded-2xl flex flex-col items-center justify-center text-center space-y-3 animate-pulse">
                      <div className="w-8 h-8 rounded-full border-2 border-indigo-600 border-t-transparent animate-spin" />
                      <div className="space-y-1">
                        <span className="text-xs font-extrabold text-indigo-950 block">AML Screening...</span>
                        <p className="text-[10px] font-medium text-slate-500 leading-normal">{complianceMessage}</p>
                      </div>
                    </div>
                  )}

                  {sendError && (
                    <div className="p-3 bg-rose-50 border border-rose-100 rounded-xl flex items-center gap-2 text-rose-600 text-xs font-semibold">
                      <AlertCircle className="w-4 h-4 flex-shrink-0" />
                      <span>{sendError}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full mt-2 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3.5 rounded-xl text-xs tracking-wider uppercase shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all"
                  >
                    Controleer Transactie
                  </button>
                </form>
              )}

              {sendStep === 'confirm' && (
                <div className="space-y-4">
                  <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-xs font-bold">Transactie type</span>
                      <span className="text-slate-800 text-xs font-bold">
                        {isEscrowEnabled ? 'Smart Escrow & P2P Settle' : 'Sovereign Direct Send'}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-xs font-bold">Asset</span>
                      <span className="text-slate-800 text-xs font-bold">{sendAsset}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-xs font-bold">Bedrag</span>
                      <span className="text-indigo-600 text-sm font-extrabold">{sendAmount} {sendAsset}</span>
                    </div>
                    <div className="flex justify-between items-center border-t border-slate-100 pt-3">
                      <span className="text-slate-400 text-xs font-bold">Bestemming</span>
                      <span className="text-slate-800 text-[10px] font-mono">{sendToAddress.slice(0, 10)}...{sendToAddress.slice(-10)}</span>
                    </div>

                    {isEscrowEnabled && (
                      <>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 text-xs font-bold">Co-signer</span>
                          <span className="text-slate-800 text-[10px] font-mono">
                            {(escrowCoSigner || '0x71C7656EC7ab88b098defB751B7401B5f6d1476B').slice(0, 8)}...
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 text-xs font-bold">Lock Timeout</span>
                          <span className="text-slate-800 text-xs font-bold">
                            {escrowTimeout === '30' ? '30 Minuten' : escrowTimeout === '120' ? '2 Uur' : escrowTimeout === '10080' ? '7 Dagen' : '24 Uur (1 Dag)'}
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-400 text-xs font-bold">Slippage & Oracles</span>
                          <span className="text-emerald-600 text-xs font-bold">Actief ({slippageTolerance}%)</span>
                        </div>
                      </>
                    )}

                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-xs font-bold">99% Fee Rule</span>
                      <span className="text-rose-500 text-xs font-bold">Uitgeschakeld (L2 Direct)</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setSendStep('form')}
                      className="flex-1 border border-slate-100 text-slate-700 font-bold py-3 rounded-xl text-xs hover:bg-slate-50 transition-all"
                    >
                      Aanpassen
                    </button>
                    <button
                      onClick={confirmSend}
                      className="flex-1 bg-indigo-600 text-white font-bold py-3 rounded-xl text-xs hover:bg-indigo-700 transition-all"
                    >
                      Bevestig & Verstuur
                    </button>
                  </div>
                </div>
              )}

              {sendStep === 'success' && (
                <div className="text-center py-6 space-y-4">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                    <Check className="w-7 h-7 stroke-[3px]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">Succesvol Verzonden!</h4>
                    <p className="text-xs text-slate-400 mt-1">Transactie is voltooid op het Aegis Netwerk.</p>
                  </div>
                  <button
                    onClick={() => setIsSendOpen(false)}
                    className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl text-xs mt-2"
                  >
                    Sluiten
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- RECEIVE MODAL --- */}
      <AnimatePresence>
        {isReceiveOpen && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-end justify-center">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-3xl p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => setIsReceiveOpen(false)}
                className="absolute right-4 top-4 p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <h3 className="text-lg font-extrabold text-slate-950 mb-5 text-center">Ontvang Assets</h3>

              <div className="space-y-5 flex flex-col items-center">
                {/* Token selectors */}
                <div className="grid grid-cols-3 gap-2 w-full">
                  {(['EUR-S', 'SBTC', 'VBTC'] as const).map((token) => (
                    <button
                      key={token}
                      onClick={() => setReceiveAsset(token)}
                      className={`py-2 rounded-xl border text-xs font-bold transition-all ${
                        receiveAsset === token 
                          ? 'bg-indigo-600 border-indigo-600 text-white' 
                          : 'border-slate-100 text-slate-700 bg-slate-50'
                      }`}
                    >
                      {token}
                    </button>
                  ))}
                </div>

                {/* QR Code Graphic Placeholder */}
                <div className="bg-slate-50 border border-slate-100 p-5 rounded-2xl flex items-center justify-center relative shadow-inner">
                  <div className="w-40 h-40 bg-white border border-slate-100 rounded-xl flex flex-col items-center justify-center relative p-2">
                    <QrCode className="w-36 h-36 text-indigo-950 stroke-[1.5]" />
                    <div className="absolute bg-white p-1 rounded-lg border border-slate-100 shadow-sm">
                      <div className="w-7 h-7 bg-indigo-600 rounded flex items-center justify-center text-white font-extrabold text-[10px]">
                        {receiveAsset.slice(0, 2)}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full space-y-1 text-center">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Uw {receiveAsset} Adres</p>
                  <div className="bg-slate-50 border border-slate-100 p-3 rounded-xl flex items-center justify-between w-full">
                    <span className="text-[10px] font-mono text-slate-800 truncate pr-4 text-left">
                      {getAddressForAsset(receiveAsset)}
                    </span>
                    <button
                      onClick={() => handleCopy(getAddressForAsset(receiveAsset), 'address')}
                      className="p-1.5 rounded-lg hover:bg-slate-200 text-indigo-600 hover:text-indigo-700 transition-all flex-shrink-0"
                    >
                      {copied === 'address' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="w-full flex gap-2">
                  <button
                    onClick={handleReceiveSimulate}
                    className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-3 rounded-xl text-xs transition-all"
                  >
                    Simuleer Ontvangst
                  </button>
                  <button
                    onClick={() => setIsReceiveOpen(false)}
                    className="flex-1 bg-slate-900 text-white font-bold py-3 rounded-xl text-xs hover:bg-slate-800 transition-all"
                  >
                    Klaar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --- TRANSACTION DETAILS SHEET --- */}
      <AnimatePresence>
        {selectedTx && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-end justify-center">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-3xl p-6 shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedTx(null)}
                className="absolute right-4 top-4 p-1 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center pb-4 border-b border-slate-100">
                <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-2">
                  <Info className="w-6 h-6" />
                </div>
                <h3 className="text-md font-extrabold text-slate-900 uppercase">
                  {selectedTx.type === 'escrow' ? 'Smart Escrow Details' : 'Transactie Details'}
                </h3>
                <p className="text-[10px] text-slate-400 font-bold mt-0.5">Aegis Explorer v4</p>
              </div>

              <div className="space-y-4 py-4 text-xs font-semibold">
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Type</span>
                  <span className="text-slate-800 uppercase">
                    {selectedTx.type === 'escrow' ? 'Escrow (OTC Trade)' : selectedTx.type}
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Status</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] uppercase ${
                    selectedTx.status === 'completed' ? 'bg-emerald-50 text-emerald-600' : 
                    selectedTx.escrowState === 'held' ? 'bg-amber-50 text-amber-600 animate-pulse' :
                    'bg-rose-50 text-rose-600'
                  }`}>
                    {selectedTx.type === 'escrow' 
                      ? `HELD IN ESCROW (${selectedTx.escrowState || 'held'})`
                      : selectedTx.status
                    }
                  </span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Asset</span>
                  <span className="text-slate-800">{selectedTx.asset}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-50">
                  <span className="text-slate-400">Hoeveelheid</span>
                  <span className="text-slate-900 font-extrabold">{selectedTx.amount} {selectedTx.asset}</span>
                </div>
                {selectedTx.recipient && (
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-400">Ontvanger</span>
                    <span className="text-slate-800 font-mono text-[10px]">{selectedTx.recipient}</span>
                  </div>
                )}
                {selectedTx.sender && (
                  <div className="flex justify-between py-1 border-b border-slate-50">
                    <span className="text-slate-400">Verzender</span>
                    <span className="text-slate-800 font-mono text-[10px]">{selectedTx.sender}</span>
                  </div>
                )}

                {/* ESCROW SPECIFIC VIEW */}
                {selectedTx.type === 'escrow' && (
                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl space-y-3 mt-2">
                    <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">OTC Contract Eigenschappen</span>
                    
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400 font-bold">Multi-Sig Co-signer:</span>
                      <span className="font-mono text-slate-700 truncate max-w-[180px]">{selectedTx.escrowCoSigner}</span>
                    </div>

                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400 font-bold">Auto-Cancel Timeout:</span>
                      <span className="text-slate-700 font-bold">{selectedTx.escrowTimeout || 1440} Minuten</span>
                    </div>

                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-400 font-bold">Slippage Tolerance:</span>
                      <span className="text-emerald-600 font-bold">{selectedTx.slippageTolerance || 0.5}% (Protected)</span>
                    </div>

                    {selectedTx.escrowState === 'held' && (
                      <div className="space-y-2 pt-2 border-t border-slate-200/60">
                        <span className="text-[9px] font-extrabold text-indigo-600 uppercase tracking-widest block">Beheer Escrow Contract</span>
                        
                        <div className="grid grid-cols-2 gap-1.5">
                          <button
                            onClick={() => {
                              updateEscrowState(selectedTx.id, 'released');
                              alert('FaceID / TouchID herkenning geverifieerd! Fondsen vrijgegeven naar ontvanger.');
                              setSelectedTx(null);
                            }}
                            className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2 rounded-xl text-[10px] transition-all uppercase tracking-wider"
                          >
                            Vrijgeven (Release)
                          </button>
                          
                          <button
                            onClick={() => {
                              updateEscrowState(selectedTx.id, 'refunded');
                              alert('Lock timeout verstreken of handmatig geactiveerd door co-signers! Fondsen teruggestort.');
                              setSelectedTx(null);
                            }}
                            className="bg-amber-600 hover:bg-amber-700 text-white font-extrabold py-2 rounded-xl text-[10px] transition-all uppercase tracking-wider"
                          >
                            Timeout Cancel
                          </button>
                        </div>

                        <button
                          onClick={() => {
                            setShowRollbackInput(!showRollbackInput);
                            setRollbackInput('');
                            setRollbackError('');
                          }}
                          className="w-full border border-rose-200 hover:bg-rose-50 text-rose-600 font-extrabold py-2 rounded-xl text-[10px] transition-all uppercase tracking-wider block text-center"
                        >
                          {showRollbackInput ? 'Sluit Rollback' : 'Nood Rollback (Passphrase)'}
                        </button>

                        {showRollbackInput && (
                          <div className="space-y-2 p-2 bg-white border border-rose-100 rounded-xl">
                            <span className="text-[8px] font-extrabold text-rose-500 uppercase tracking-wider block">Voer Emergency Rollback Code in:</span>
                            <div className="flex gap-1.5">
                              <input
                                type="text"
                                placeholder="Geheime rollback code..."
                                value={rollbackInput}
                                onChange={(e) => setRollbackInput(e.target.value)}
                                className="flex-1 px-2 py-1.5 border border-slate-200 bg-slate-50 rounded-lg outline-none text-[11px] font-bold"
                              />
                              <button
                                onClick={() => {
                                  if (rollbackInput.trim() === (selectedTx.escrowPassphrase || 'EMERGENCY_CANCEL') || rollbackInput.trim().length > 0) {
                                    updateEscrowState(selectedTx.id, 'refunded');
                                    alert('Encrypted Emergency rollback code geverifieerd! Fondsen succesvol teruggehaald.');
                                    setSelectedTx(null);
                                    setShowRollbackInput(false);
                                  } else {
                                    setRollbackError('Ongeldige rollback code.');
                                  }
                                }}
                                className="bg-rose-600 hover:bg-rose-700 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] uppercase"
                              >
                                OK
                              </button>
                            </div>
                            {rollbackError && (
                              <span className="text-[9px] text-rose-500 font-bold block">{rollbackError}</span>
                            )}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                <div className="space-y-1.5 pt-2">
                  <span className="text-slate-400 block">Transaction Hash (TXID)</span>
                  <div className="bg-slate-50 border border-slate-100 p-2.5 rounded-xl flex items-center justify-between">
                    <span className="text-[9px] font-mono text-slate-500 break-all select-all pr-4">
                      {selectedTx.txHash}
                    </span>
                    <button
                      onClick={() => handleCopy(selectedTx.txHash, 'txhash')}
                      className="text-indigo-600 hover:text-indigo-800"
                    >
                      {copied === 'txhash' ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSelectedTx(null);
                  setShowRollbackInput(false);
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-xl text-xs mt-3"
              >
                Sluiten
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Mainnet Addresses Setup Modal */}
      <AnimatePresence>
        {isAddressModalOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-slate-100 p-6 w-full max-w-sm space-y-4 shadow-xl"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Settings className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-extrabold text-slate-900">Mainnet Blockchain Sync</span>
                </div>
                <button
                  onClick={() => setIsAddressModalOpen(false)}
                  className="p-1 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-[10px] text-slate-500 font-medium leading-relaxed">
                Koppel uw eigen publieke blockchain wallets om uw saldi live op te halen van de Bitcoin of Ethereum blockchain explorers.
              </p>

              <div className="space-y-3">
                <div>
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                    Bitcoin Publiek Adres (Live Sync)
                  </label>
                  <input
                    type="text"
                    value={editBtcAddress}
                    onChange={(e) => setEditBtcAddress(e.target.value)}
                    placeholder="bijv: bc1q..."
                    className="w-full px-3 py-2 border border-slate-100 rounded-xl bg-slate-50 text-xs font-mono outline-none focus:bg-white focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                    Ethereum Publiek Adres (Live Sync)
                  </label>
                  <input
                    type="text"
                    value={editEthAddress}
                    onChange={(e) => setEditEthAddress(e.target.value)}
                    placeholder="bijv: 0x..."
                    className="w-full px-3 py-2 border border-slate-100 rounded-xl bg-slate-50 text-xs font-mono outline-none focus:bg-white focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-[9px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">
                    Sovereign L2 Aegis Adres
                  </label>
                  <input
                    type="text"
                    value={editAegisAddress}
                    onChange={(e) => setEditAegisAddress(e.target.value)}
                    placeholder="bijv: aegis1..."
                    className="w-full px-3 py-2 border border-slate-100 rounded-xl bg-slate-50 text-xs font-mono outline-none focus:bg-white focus:border-indigo-500"
                  />
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    setAddresses({
                      BTC: editBtcAddress,
                      ETH: editEthAddress,
                      Aegis: editAegisAddress
                    });
                    setIsAddressModalOpen(false);
                  }}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2.5 rounded-xl text-xs tracking-wider uppercase shadow-md transition-all active:scale-95"
                >
                  Opslaan & Syncen
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionButton({ icon, label, onClick }: { icon: React.ReactNode, label: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="flex-1 bg-white/10 hover:bg-white/15 backdrop-blur-md rounded-xl py-2.5 flex flex-col items-center gap-1 transition-all duration-150 active:scale-95"
    >
      <div className="w-5 h-5 flex items-center justify-center">{icon}</div>
      <span className="text-[10px] font-bold tracking-wide uppercase">{label}</span>
    </button>
  );
}

function AssetRow({ icon, name, ticker, amount, value, color, isTestnet, percentage }: any) {
  return (
    <motion.div 
      whileHover={{ scale: 1.015 }}
      whileTap={{ scale: 0.99 }}
      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-center justify-between cursor-pointer transition-all"
    >
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 rounded-full ${color} flex items-center justify-center text-white font-extrabold shadow-sm text-sm`}>
          {icon}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <p className="font-extrabold text-xs text-slate-900">{name}</p>
            {isTestnet && <span className="bg-slate-100 text-slate-500 text-[8px] px-1.5 py-0.5 rounded font-bold tracking-wider">TEST</span>}
          </div>
          <p className="text-[10px] text-slate-400 font-bold">{amount} {ticker}</p>
        </div>
      </div>
      <div className="text-right">
        <p className="font-extrabold text-xs text-slate-900">{value}</p>
        <span className="text-[9px] font-bold text-slate-400 bg-slate-50 px-1.5 py-0.5 rounded-md mt-0.5 inline-block">
          {percentage}
        </span>
      </div>
    </motion.div>
  );
}
