import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Info, 
  HelpCircle, 
  ShieldCheck, 
  Landmark, 
  Link2, 
  Fingerprint, 
  AlertCircle, 
  Terminal, 
  CheckCircle2, 
  Sparkles, 
  Activity, 
  Globe, 
  Lock, 
  FileText, 
  Coins,
  ChevronRight,
  UserCheck
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

interface InfoPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = 'overview' | 'features' | 'faq' | 'sandbox';

export function InfoPopup({ isOpen, onClose }: InfoPopupProps) {
  const { balances, prices, wcSessions } = useWallet();
  const [activeTab, setActiveTab] = useState<TabType>('overview');

  // Interactive Sandbox state
  const [sandboxLog, setSandboxLog] = useState<string[]>(['Sovereign Safe Sandbox v1.2.0 geladen.']);
  const [isSandboxRunning, setIsSandboxRunning] = useState(false);
  const [sandboxResult, setSandboxResult] = useState<string | null>(null);

  // Auto-open guide check (optional client-side local preference)
  useEffect(() => {
    const hasVisited = localStorage.getItem('sovereign_core_visited');
    if (!hasVisited && isOpen) {
      localStorage.setItem('sovereign_core_visited', 'true');
    }
  }, [isOpen]);

  const runComplianceCheckSandbox = () => {
    setIsSandboxRunning(true);
    setSandboxResult(null);
    setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Start compliance scan op adres 0x71C7...f6d1476B...`]);
    
    setTimeout(() => {
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Adres cross-referencing met OFAC Specially Designated Nationals (SDN) lijst...`]);
    }, 600);

    setTimeout(() => {
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] AML risicoscore berekening via Aegis Screener...`]);
    }, 1200);

    setTimeout(() => {
      setIsSandboxRunning(false);
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Scan voltooid. Status: CLEAN (Risicoscore 0.02%)`]);
      setSandboxResult('compliance_ok');
    }, 1800);
  };

  const runReserveAuditSandbox = () => {
    setIsSandboxRunning(true);
    setSandboxResult(null);
    setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Real-time Proof of Reserve audit gestart...`]);
    
    setTimeout(() => {
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Bezig met ophalen van dApp reserve-oracle feeds...`]);
    }, 600);

    setTimeout(() => {
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Validatie van kluissaldi (Nederlandsche Bank Certificaat #NL-980)...`]);
    }, 1200);

    setTimeout(() => {
      setIsSandboxRunning(false);
      setSandboxLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Audit succesvol afgerond. Dekkingsgraad EUR-S: 104.2% (Over-gecollateraliseerd)`]);
      setSandboxResult('audit_ok');
    }, 1800);
  };

  const clearSandboxLogs = () => {
    setSandboxLog(['Safe Sandbox gereset. Selecteer een simulatie hierboven.']);
    setSandboxResult(null);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl border border-slate-200/80 flex flex-col max-h-[85vh]"
          >
            {/* Header banner */}
            <div className="bg-slate-900 text-white p-5 pb-4 relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                    <Info className="w-4.5 h-4.5 text-white" />
                  </div>
                  <div>
                    <h3 className="text-sm font-black tracking-tight uppercase">Sovereign Core Hub</h3>
                    <p className="text-[9px] text-slate-400 font-bold uppercase tracking-widest">Systeem Handleiding & Informatie</p>
                  </div>
                </div>
                <button
                  onClick={onClose}
                  className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 text-slate-300 flex items-center justify-center transition-all cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Custom Tabs */}
            <div className="bg-slate-50 border-b border-slate-150 px-4 py-2 flex gap-1 shrink-0">
              {(['overview', 'features', 'faq', 'sandbox'] as TabType[]).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition-all text-center ${
                    activeTab === tab
                      ? 'bg-slate-900 text-white shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                  }`}
                >
                  {tab === 'overview' && 'Overzicht'}
                  {tab === 'features' && 'Functies'}
                  {tab === 'faq' && 'F.A.Q.'}
                  {tab === 'sandbox' && 'Sandbox'}
                </button>
              ))}
            </div>

            {/* Scrollable Content Area */}
            <div className="overflow-y-auto p-5 space-y-4 flex-1 text-xs text-slate-700 font-semibold">
              
              {/* TAB 1: OVERVIEW */}
              {activeTab === 'overview' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide flex items-center gap-1.5">
                      <Sparkles className="w-4 h-4 text-indigo-600" />
                      Welkom bij Sovereign Core
                    </h4>
                    <p className="leading-relaxed text-slate-600">
                      Sovereign Core is de ultieme gedecentraliseerde applicatie voor het beheren van Nederlandse soevereine crypto-activa en Web3-bruggen. 
                      Dit is een beveiligde crypto-omgeving met autonome nalevingscontrole, real-time proof-of-reserve audits en geavanceerde OTC smart contracts.
                    </p>
                  </div>

                  {/* Core Protocol Stats */}
                  <div className="bg-indigo-50/50 border border-indigo-100/60 p-4 rounded-2xl space-y-3">
                    <span className="text-[9px] font-extrabold text-indigo-900 uppercase tracking-widest block">
                      Real-time Systeem Telemetrie
                    </span>
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="bg-white p-2.5 rounded-xl border border-indigo-50/50 shadow-xs">
                        <span className="text-[9px] text-slate-400 font-bold uppercase block leading-none mb-1">
                          Consensus Nodes
                        </span>
                        <span className="text-xs font-black text-slate-900 block leading-tight flex items-center gap-1.5">
                          <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                          5 / 5 Actief
                        </span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-indigo-50/50 shadow-xs">
                        <span className="text-[9px] text-slate-400 font-bold uppercase block leading-none mb-1">
                          Simulated TVL
                        </span>
                        <span className="text-xs font-black text-slate-900 block leading-tight flex items-center gap-1">
                          € 124.8M <span className="text-[8px] text-emerald-600 font-black">+4.2%</span>
                        </span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-indigo-50/50 shadow-xs">
                        <span className="text-[9px] text-slate-400 font-bold uppercase block leading-none mb-1">
                          EUR-S Stable Rate
                        </span>
                        <span className="text-xs font-black text-slate-900 block leading-tight">
                          1 EUR-S = € 1,00
                        </span>
                      </div>

                      <div className="bg-white p-2.5 rounded-xl border border-indigo-50/50 shadow-xs">
                        <span className="text-[9px] text-slate-400 font-bold uppercase block leading-none mb-1">
                          dApp Bridges
                        </span>
                        <span className="text-xs font-black text-slate-900 block leading-tight">
                          {wcSessions.length} Gekoppeld
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl flex gap-3 items-start">
                    <ShieldCheck className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-extrabold text-slate-950 block">Volledig Autonome Custody</span>
                      <p className="text-[10px] text-slate-500 leading-normal font-semibold mt-0.5">
                        In tegenstelling tot traditionele banken heeft niemand behalve u toegang tot uw private keys of back-up codes. Al uw gegevens blijven lokaal opgeslagen.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: FEATURES */}
              {activeTab === 'features' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-3">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                      Geavanceerde Systeemfuncties
                    </h4>
                    <p className="text-slate-500 leading-relaxed text-[11px]">
                      Sovereign Core implementeert next-gen functies die de norm leggen voor soeverein digitaal vermogensbeheer.
                    </p>
                  </div>

                  {/* Feature 1 */}
                  <div className="border border-slate-100 bg-slate-50/50 p-3.5 rounded-2xl space-y-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                      <Landmark className="w-4 h-4 text-indigo-600" />
                      Proof of Reserve Audits
                    </span>
                    <p className="text-[10px] text-slate-500 leading-normal font-medium">
                      Ondersteunt real-time transparantie voor de <strong>EUR-S</strong> (fiat-ondersteund) en <strong>VBTC</strong> (fysieke goudstaven en BTC reserves) tokens. 
                      U kunt op elk moment de fysieke kluissaldi en auditrapporten verifiëren.
                    </p>
                  </div>

                  {/* Feature 2 */}
                  <div className="border border-slate-100 bg-slate-50/50 p-3.5 rounded-2xl space-y-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                      <Lock className="w-4 h-4 text-purple-600" />
                      Smart Escrow & P2P Settle
                    </span>
                    <p className="text-[10px] text-slate-500 leading-normal font-medium">
                      Beveilig OTC trades met direct ingebouwde Multi-Signature, automatische lock timeouts, en emergency rollback mechanismen. 
                      Als marktprijzen de slippage drempel overschrijden, blokkeert het contract direct.
                    </p>
                  </div>

                  {/* Feature 3 */}
                  <div className="border border-slate-100 bg-slate-50/50 p-3.5 rounded-2xl space-y-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                      <Fingerprint className="w-4 h-4 text-emerald-600" />
                      OFAC / AML Compliance Screener
                    </span>
                    <p className="text-[10px] text-slate-500 leading-normal font-medium">
                      Wanneer ingeschakeld in de Instellingen, scant de Sovereign Compliance Engine elk bestemmingsadres tegen sanctielijsten. 
                      Combineer met <strong>Strict Whitelisting</strong> voor enterprise-grade veiligheid.
                    </p>
                  </div>

                  {/* Feature 4 */}
                  <div className="border border-slate-100 bg-slate-50/50 p-3.5 rounded-2xl space-y-1.5">
                    <span className="flex items-center gap-1.5 text-xs font-black text-slate-900">
                      <Link2 className="w-4 h-4 text-sky-600" />
                      WalletConnect Bridge v2
                    </span>
                    <p className="text-[10px] text-slate-500 leading-normal font-medium">
                      Koppel uw wallet direct aan dApps (zoals exchanges en NFT markten). 
                      Inkomende dApp transactieverzoeken ondergaan de compliance screening en vereisen uw biometrische FaceID handtekening.
                    </p>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: FAQ */}
              {activeTab === 'faq' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-3.5"
                >
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                    Veelgestelde Vragen (F.A.Q.)
                  </h4>

                  <div className="space-y-3 divide-y divide-slate-100">
                    <div className="pt-2.5 first:pt-0 space-y-1">
                      <span className="text-[11px] font-extrabold text-slate-950 block">Hoe koop of mint ik EUR-S en Sovereign-valuta's?</span>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                        U kunt EUR-S direct minten op de <strong>Sovereign Reserves</strong> pagina. Voer het gewenste IBAN en mint-bedrag in om de soevereine reserves te verhogen en uw wallet saldo direct op te waarderen.
                      </p>
                    </div>

                    <div className="pt-2.5 space-y-1">
                      <span className="text-[11px] font-extrabold text-slate-950 block">Wat is het voordeel van VBTC ten opzichte van reguliere Bitcoin?</span>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                        VBTC (Vaulted Bitcoin) is een soeverein gedekt BTC-derivaat dat direct in uw wallet rente genereert, en dat 1-op-1 gedekt is door fysieke goudreserves in de kluizen van de Noyes Central Registry.
                      </p>
                    </div>

                    <div className="pt-2.5 space-y-1">
                      <span className="text-[11px] font-extrabold text-slate-950 block">Hoe werkt de Emergency Rollback Code in Escrow?</span>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                        Tijdens het opzetten van een Smart Escrow transactie op het Dashboard, kiest u een rollback code. 
                        Indien er een conflict optreedt of de co-signer weigert mee te werken, kunt u hiermee de fondsen handmatig terughalen.
                      </p>
                    </div>

                    <div className="pt-2.5 space-y-1">
                      <span className="text-[11px] font-extrabold text-slate-950 block">Is deze wallet gereguleerd door toezichthouders?</span>
                      <p className="text-[10px] text-slate-500 leading-relaxed font-semibold">
                        De Sovereign Core-wallet draait volledig non-custodial op soevereine, gedecentraliseerde infrastructuur. De compliance screener helpt u te voldoen aan lokale wetgeving, maar u behoudt te allen tijde de volledige controle.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: SANDBOX SIMULATOR */}
              {activeTab === 'sandbox' && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <h4 className="text-xs font-black text-slate-900 uppercase tracking-wide">
                      Sovereign Sandbox Simulator
                    </h4>
                    <p className="text-slate-500 leading-relaxed text-[11px]">
                      Simuleer en test de geavanceerde beveiligings- en auditfuncties van uw wallet direct in deze geïsoleerde sandbox omgeving.
                    </p>
                  </div>

                  {/* Sandbox Operations trigger */}
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      disabled={isSandboxRunning}
                      onClick={runComplianceCheckSandbox}
                      className="bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white font-extrabold py-2 px-3 rounded-xl text-[10px] transition-all uppercase tracking-wider flex items-center justify-center gap-1"
                    >
                      Test AML Screener
                    </button>
                    <button
                      type="button"
                      disabled={isSandboxRunning}
                      onClick={runReserveAuditSandbox}
                      className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-extrabold py-2 px-3 rounded-xl text-[10px] transition-all uppercase tracking-wider flex items-center justify-center gap-1"
                    >
                      Test Reserve Audit
                    </button>
                  </div>

                  {/* Sandbox Output Logs Terminal */}
                  <div className="bg-slate-950 border border-slate-900 rounded-2xl p-3.5 space-y-2.5 shadow-inner">
                    <div className="flex justify-between items-center pb-2 border-b border-slate-900">
                      <span className="text-[9px] font-mono text-slate-500 uppercase flex items-center gap-1.5">
                        <Terminal className="w-3 h-3 text-indigo-500" /> Console Logs
                      </span>
                      <button
                        onClick={clearSandboxLogs}
                        disabled={isSandboxRunning}
                        className="text-[9px] font-extrabold text-indigo-400 hover:text-indigo-300 disabled:opacity-45 cursor-pointer"
                      >
                        Wissen
                      </button>
                    </div>

                    <div className="font-mono text-[9px] text-slate-300 space-y-1.5 max-h-[140px] overflow-y-auto leading-relaxed">
                      {sandboxLog.map((log, index) => (
                        <p key={index} className="text-indigo-200">
                          {log}
                        </p>
                      ))}
                      {isSandboxRunning && (
                        <div className="flex items-center gap-1 text-slate-400">
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce" />
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Sandbox Feedback Alerts */}
                  <AnimatePresence>
                    {sandboxResult && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className={`p-3.5 rounded-xl border flex gap-3 items-start ${
                          sandboxResult === 'compliance_ok'
                            ? 'bg-emerald-50 border-emerald-100 text-emerald-950'
                            : 'bg-indigo-50 border-indigo-100 text-indigo-950'
                        }`}
                      >
                        <CheckCircle2 className={`w-4.5 h-4.5 shrink-0 mt-0.5 ${
                          sandboxResult === 'compliance_ok' ? 'text-emerald-600' : 'text-indigo-600'
                        }`} />
                        <div>
                          <span className="text-[11px] font-black uppercase tracking-wider block">
                            {sandboxResult === 'compliance_ok' ? 'AML Screener Succes' : 'Audit Rapport Gegenereerd'}
                          </span>
                          <p className="text-[10px] text-slate-600 leading-normal font-semibold mt-0.5">
                            {sandboxResult === 'compliance_ok' 
                              ? 'Het adres is veilig gecategoriseerd en goedgekeurd voor directe multi-sig transfers. Geen waarschuwingen gevonden.'
                              : 'Real-time dekkingsrapport geverifieerd. Er is €118,521,430 opgeslagen bij DNB, ter dekking van alle EUR-S in omloop.'
                            }
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

            </div>

            {/* Footer actions */}
            <div className="bg-slate-50 border-t border-slate-150 p-4.5 flex items-center justify-between shrink-0">
              <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                Sovereign Protocol v1.4 • Secure Edition
              </span>
              <button
                onClick={onClose}
                className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-4.5 py-2 rounded-xl text-xs uppercase tracking-wider transition-all"
              >
                Sluiten (Close)
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
