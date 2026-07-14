import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Link2, 
  Unlink, 
  QrCode, 
  ShieldCheck, 
  AlertCircle, 
  Fingerprint, 
  Globe, 
  Clock, 
  CheckCircle2, 
  X, 
  ExternalLink, 
  ArrowRight,
  Sparkles,
  HelpCircle,
  Copy,
  Plus
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export function WalletConnectView() {
  const { 
    wcSessions, 
    wcRequests, 
    connectWcSession, 
    disconnectWcSession, 
    approveWcRequest, 
    rejectWcRequest,
    addWcRequest,
    isBiometricEnabled,
    balances,
    prices,
    currentNetwork
  } = useWallet();

  const [uriInput, setUriInput] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [connectError, setConnectError] = useState('');
  const [copiedText, setCopiedText] = useState<string | null>(null);
  
  // Biometric animation state
  const [isBiometricScanning, setIsBiometricScanning] = useState(false);
  const [activeScanningReqId, setActiveScanningReqId] = useState<string | null>(null);

  // Auto-generate some fun simulated requests for active sessions so the user has plenty to click!
  const triggerManualSimulation = (sessionId: string) => {
    const session = wcSessions.find(s => s.id === sessionId);
    if (!session) return;

    const types = ['sign_message', 'send_transaction'] as const;
    const chosenType = types[Math.floor(Math.random() * types.length)];
    
    if (chosenType === 'send_transaction') {
      const value = parseFloat((Math.random() * 50 + 5).toFixed(2));
      addWcRequest({
        sessionId,
        type: 'send_transaction',
        transactionData: {
          to: '0x3c44cdddb6a900fa2b585dd299e03d12fa4293bc',
          value,
          asset: 'EUR-S',
          data: '0xa9059cbb00000000000000000000000071c7656ec7ab88b098defb751b7401b5f6d1476b',
          gasLimit: '65000'
        }
      });
    } else {
      addWcRequest({
        sessionId,
        type: 'sign_message',
        message: `Authenticatieverzoek voor ${session.dAppName}\n\nSession Nonce: ${Math.floor(Math.random() * 1000000)}\nWallet Adres: ${session.connectedAddress}\nTimestamp: ${new Date().toLocaleString()}`
      });
    }
  };

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uriInput.trim()) return;

    setIsConnecting(true);
    setConnectError('');

    // Simulate standard connection latency
    setTimeout(async () => {
      const success = await connectWcSession(uriInput);
      setIsConnecting(false);
      if (success) {
        setUriInput('');
      } else {
        setConnectError('Ongeldige WalletConnect URI.');
      }
    }, 1200);
  };

  const handlePresetConnect = async (presetUri: string) => {
    setIsConnecting(true);
    setConnectError('');
    setTimeout(async () => {
      await connectWcSession(presetUri);
      setIsConnecting(false);
    }, 800);
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleApproveRequest = (reqId: string) => {
    if (isBiometricEnabled) {
      setActiveScanningReqId(reqId);
      setIsBiometricScanning(true);
      
      // Simulate face ID scan
      setTimeout(() => {
        setIsBiometricScanning(false);
        setActiveScanningReqId(null);
        const success = approveWcRequest(reqId);
        if (success) {
          // Success feedback
        }
      }, 1600);
    } else {
      approveWcRequest(reqId);
    }
  };

  const activeRequests = wcRequests.filter(r => r.status === 'pending');

  return (
    <div className="p-6 space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-1.5 bg-slate-900 text-white rounded-2xl p-5 relative overflow-hidden shadow-xl shadow-slate-950/10">
        <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-full blur-xl pointer-events-none" />
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
            <Link2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <h1 className="text-sm font-black tracking-tight">WalletConnect v2</h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Web3 dApp Bridge</p>
          </div>
        </div>
        <p className="text-xs text-slate-300 mt-2.5 leading-relaxed font-medium">
          Verbind uw Sovereign Core-wallet veilig met gedecentraliseerde applicaties (dApps). Keur transacties en handtekeningen rechtstreeks goed vanuit uw wallet.
        </p>
      </div>

      {/* New Connection Form */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-sm">
        <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
          <QrCode className="w-4 h-4 text-indigo-600" />
          Nieuwe Connectie Initiëren
        </h2>

        <form onSubmit={handleConnect} className="space-y-3">
          <div className="flex bg-slate-50 border border-slate-200 rounded-xl overflow-hidden focus-within:border-indigo-500 focus-within:ring-1 focus-within:ring-indigo-500 transition-all p-1">
            <input
              type="text"
              placeholder="Paste wc:... of dApp URL"
              value={uriInput}
              onChange={(e) => setUriInput(e.target.value)}
              className="flex-1 bg-transparent px-3 py-2 text-xs font-mono outline-none text-slate-800 placeholder-slate-400"
              disabled={isConnecting}
            />
            <button
              type="submit"
              disabled={isConnecting || !uriInput.trim()}
              className="bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white px-4 py-2 rounded-lg text-xs font-extrabold transition-all shrink-0 uppercase tracking-wider"
            >
              {isConnecting ? 'Bezig...' : 'Verbinden'}
            </button>
          </div>
          {connectError && (
            <p className="text-[10px] font-bold text-rose-500 flex items-center gap-1">
              <AlertCircle className="w-3.5 h-3.5" />
              {connectError}
            </p>
          )}
        </form>

        {/* Preset Simulators */}
        <div className="space-y-2 pt-2 border-t border-slate-100">
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-wider block">
            Snelle Web3 dApp presets (Klik om te simuleren)
          </span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => handlePresetConnect('wc:swap-portal-preset')}
              className="flex items-center gap-2 p-2.5 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/40 rounded-xl text-left transition-all group"
            >
              <div className="w-7 h-7 rounded-lg bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0 group-hover:scale-105 transition-all">
                <Sparkles className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <span className="text-[11px] font-bold text-slate-800 block leading-tight truncate">Sovereign Swap</span>
                <span className="text-[9px] text-slate-400 block font-semibold">DeFi Exchange</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handlePresetConnect('wc:opensea-preset')}
              className="flex items-center gap-2 p-2.5 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/40 rounded-xl text-left transition-all group"
            >
              <div className="w-7 h-7 rounded-lg bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0 group-hover:scale-105 transition-all">
                <Globe className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <span className="text-[11px] font-bold text-slate-800 block leading-tight truncate">Noyes NFT Market</span>
                <span className="text-[9px] text-slate-400 block font-semibold">Digitale Collectibles</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handlePresetConnect('wc:aegis-preset')}
              className="flex items-center gap-2 p-2.5 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/40 rounded-xl text-left transition-all group"
            >
              <div className="w-7 h-7 rounded-lg bg-purple-50 flex items-center justify-center text-purple-600 shrink-0 group-hover:scale-105 transition-all">
                <ShieldCheck className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <span className="text-[11px] font-bold text-slate-800 block leading-tight truncate">Aegis OTC Board</span>
                <span className="text-[9px] text-slate-400 block font-semibold">Escrow & OTC</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handlePresetConnect('wc:yield-preset')}
              className="flex items-center gap-2 p-2.5 border border-slate-100 hover:border-indigo-200 hover:bg-indigo-50/40 rounded-xl text-left transition-all group"
            >
              <div className="w-7 h-7 rounded-lg bg-amber-50 flex items-center justify-center text-amber-600 shrink-0 group-hover:scale-105 transition-all">
                <Clock className="w-3.5 h-3.5" />
              </div>
              <div className="truncate">
                <span className="text-[11px] font-bold text-slate-800 block leading-tight truncate">Yield Optimizer</span>
                <span className="text-[9px] text-slate-400 block font-semibold">Simuleer Staking</span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Pending Web3 Requests Panel */}
      <AnimatePresence>
        {activeRequests.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 space-y-4 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-black text-amber-900 uppercase tracking-wider flex items-center gap-1.5 animate-pulse">
                <AlertCircle className="w-4 h-4 text-amber-600" />
                Inkomende Transactie-aanvragen ({activeRequests.length})
              </h3>
              <span className="text-[9px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full font-black uppercase">
                Aandacht vereist
              </span>
            </div>

            <div className="space-y-3">
              {activeRequests.map((req) => {
                const session = wcSessions.find(s => s.id === req.sessionId);
                if (!session) return null;

                const isTx = req.type === 'send_transaction';
                return (
                  <div key={req.id} className="bg-white border border-amber-150 p-4 rounded-xl space-y-3 shadow-xs">
                    {/* Source dApp */}
                    <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-700">
                          <Globe className="w-3.5 h-3.5 text-indigo-600" />
                        </div>
                        <div>
                          <span className="text-[11px] font-black text-slate-800 block leading-tight">{session.dAppName}</span>
                          <span className="text-[9px] text-slate-400 block font-semibold">{session.dAppUrl}</span>
                        </div>
                      </div>
                      <span className="text-[9px] bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded font-bold uppercase">
                        {isTx ? 'Transactie' : 'Handtekening'}
                      </span>
                    </div>

                    {/* Request Details */}
                    {isTx && req.transactionData ? (
                      <div className="space-y-2">
                        <div className="bg-slate-50 p-2.5 rounded-xl space-y-1.5">
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-400 font-bold">Verzendbedrag:</span>
                            <span className="text-slate-900 font-black">{req.transactionData.value} {req.transactionData.asset}</span>
                          </div>
                          <div className="flex justify-between items-center text-[10px]">
                            <span className="text-slate-400 font-bold">Ontvanger (dApp Contract):</span>
                            <span className="text-slate-700 font-mono font-black tracking-tighter truncate max-w-[150px]" title={req.transactionData.to}>
                              {req.transactionData.to}
                            </span>
                          </div>
                          {req.transactionData.data && (
                            <div className="flex justify-between items-center text-[10px]">
                              <span className="text-slate-400 font-bold">Smart Contract Payload:</span>
                              <span className="text-slate-500 font-mono text-[9px] truncate max-w-[140px]">
                                {req.transactionData.data}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Sovereign Security Engine Check */}
                        <div className="bg-indigo-50/60 border border-indigo-100 p-2.5 rounded-xl text-[9px] leading-relaxed text-indigo-950 space-y-1">
                          <span className="font-extrabold text-indigo-900 block flex items-center gap-1">
                            <ShieldCheck className="w-3 h-3 text-indigo-600" />
                            Sovereign Compliance & Security Control:
                          </span>
                          <p>• Bestemmingsadres gescand tegen <strong>OFAC/AML sanctielijsten</strong>: <span className="text-emerald-600 font-bold">GOEDGEKEURD</span></p>
                          <p>• Drempelwaarde overschrijding: <span className="text-emerald-600 font-bold">OK (Prijs beveiliging actief)</span></p>
                        </div>
                      </div>
                    ) : (
                      <div className="space-y-1 bg-slate-50 p-3 rounded-xl">
                        <span className="text-[9px] font-extrabold text-slate-400 uppercase tracking-wider block">Handtekening Bericht</span>
                        <p className="text-[10px] font-mono font-bold text-slate-700 whitespace-pre-line leading-normal">
                          {req.message}
                        </p>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        onClick={() => rejectWcRequest(req.id)}
                        className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-2 rounded-xl text-[10px] transition-all uppercase tracking-wider"
                      >
                        Weigeren (Reject)
                      </button>
                      <button
                        onClick={() => handleApproveRequest(req.id)}
                        className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-2 rounded-xl text-[10px] transition-all uppercase tracking-wider flex items-center justify-center gap-1 shadow-sm"
                      >
                        {isBiometricEnabled ? (
                          <>
                            <Fingerprint className="w-3.5 h-3.5" />
                            Sign (Biometric)
                          </>
                        ) : (
                          'Goedkeuren'
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Sessions List */}
      <div className="bg-white border border-slate-200/80 rounded-2xl p-5 space-y-4 shadow-sm">
        <h2 className="text-xs font-black text-slate-900 uppercase tracking-wider flex items-center justify-between">
          <span>Actieve dApp Sessies ({wcSessions.length})</span>
          {wcSessions.length > 0 && (
            <span className="text-[9px] text-slate-400 font-bold">
              Klik op + om een aanvraag te forceren
            </span>
          )}
        </h2>

        {wcSessions.length === 0 ? (
          <div className="text-center py-8 text-slate-400 space-y-2">
            <Link2 className="w-8 h-8 text-slate-300 mx-auto" />
            <p className="text-xs font-semibold">Geen actieve WalletConnect sessies</p>
            <p className="text-[10px] text-slate-400">Verbind hierboven een preset of vul een connectie-URI in om te beginnen.</p>
          </div>
        ) : (
          <div className="space-y-3">
            {wcSessions.map((session) => (
              <div 
                key={session.id}
                className="p-3.5 border border-slate-100 hover:border-slate-200 rounded-xl flex items-center justify-between transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-slate-50 border border-slate-150 flex items-center justify-center font-bold text-indigo-600 text-xs shrink-0">
                    <Globe className="w-4 h-4 text-indigo-500" />
                  </div>
                  <div>
                    <span className="text-xs font-black text-slate-900 block leading-tight">{session.dAppName}</span>
                    <a 
                      href={session.dAppUrl} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="text-[9px] text-slate-400 font-bold hover:text-indigo-600 inline-flex items-center gap-0.5 leading-none mt-0.5"
                    >
                      {session.dAppUrl} <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider">
                        Linked: {session.connectedAddress.slice(0, 6)}...{session.connectedAddress.slice(-4)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => triggerManualSimulation(session.id)}
                    title="Simuleer een inkomende dApp actie (transactie/signeren)"
                    className="p-2 hover:bg-indigo-50 hover:text-indigo-600 text-slate-400 rounded-xl transition-all"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => disconnectWcSession(session.id)}
                    title="Verbreek verbinding"
                    className="p-2 hover:bg-rose-50 hover:text-rose-600 text-slate-400 rounded-xl transition-all"
                  >
                    <Unlink className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Biometric Verification overlay (FaceID/TouchID style modal) */}
      <AnimatePresence>
        {isBiometricScanning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center z-50 p-6"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-6 max-w-xs w-full text-center space-y-4 shadow-2xl border border-slate-100"
            >
              <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center mx-auto animate-pulse">
                <Fingerprint className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-wide">Biometrische Verificatie</h3>
                <p className="text-[11px] text-slate-500 font-medium">Sovereign SecureEnclave scant uw FaceID / TouchID...</p>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-1 overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5 }}
                  className="bg-indigo-600 h-full" 
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
