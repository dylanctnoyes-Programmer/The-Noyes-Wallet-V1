import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Wallet, 
  ArrowLeftRight, 
  Landmark, 
  Settings, 
  Menu, 
  Bell, 
  Anchor, 
  Cpu, 
  X, 
  ChevronRight, 
  Globe, 
  Server, 
  Activity, 
  Check, 
  Zap, 
  ShieldAlert, 
  ArrowUpRight,
  Link2,
  HelpCircle
} from 'lucide-react';
import { useWallet, NETWORKS, Network } from '../context/WalletContext';
import { InfoPopup } from './InfoPopup';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

type DropdownCategory = 'networks' | 'pages' | 'nodes';

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const { currentNetwork, setNetwork } = useWallet();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<DropdownCategory>('pages');
  const [isInfoOpen, setIsInfoOpen] = useState(() => !localStorage.getItem('sovereign_core_visited'));
  
  // Peer nodes quick stats for the menu
  const [menuNodes, setMenuNodes] = useState([
    { name: 'Noyes-Validator-NL01', ping: 12, status: 'connected' },
    { name: 'Noyes-Validator-DXB02', ping: 84, status: 'connected' },
    { name: 'Noyes-Sovereign-Bridge', ping: 24, status: 'connected' },
    { name: 'Noyes-Fullnode-US03', ping: 98, status: 'connected' },
    { name: 'Noyes-Light-SG04', ping: 145, status: 'syncing' }
  ]);
  const [isMenuPinging, setIsMenuPinging] = useState(false);

  const handleMenuPing = () => {
    setIsMenuPinging(true);
    setTimeout(() => {
      setMenuNodes(prev => prev.map(n => ({
        ...n,
        ping: Math.max(4, n.ping + Math.floor(Math.random() * 20) - 10)
      })));
      setIsMenuPinging(false);
    }, 1200);
  };

  const handlePageSelect = (pageKey: string) => {
    onTabChange(pageKey);
    setIsMenuOpen(false);
  };

  const handleNetworkSelect = (network: Network) => {
    setNetwork(network);
    if (network.chainId === 909) {
      // Auto-navigate to Noyes L2 Hub when switching to Noyes network!
      onTabChange('noyes');
    }
    setIsMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex justify-center py-4 md:py-8 transition-colors">
      <div className="w-full max-w-md bg-slate-50 min-h-[90vh] md:min-h-[850px] md:max-h-[880px] md:rounded-[40px] shadow-2xl flex flex-col relative overflow-hidden border border-slate-200/60">
        
        {/* Header */}
        <header className="px-6 py-4.5 flex justify-between items-center bg-white border-b border-slate-100 sticky top-0 z-40 shadow-sm">
          <div 
            onClick={() => setIsMenuOpen(!isMenuOpen)} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="w-8.5 h-8.5 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-sm tracking-tighter shadow-md shadow-indigo-100 group-hover:scale-105 transition-all">
              S
            </div>
            <div>
              <span className="font-extrabold text-sm tracking-tight text-slate-900 block group-hover:text-indigo-600 transition-colors">
                Sovereign Core
              </span>
              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                {currentNetwork.name}
              </span>
            </div>
          </div>
          
          <div className="flex gap-3 text-slate-500">
            <button
              type="button"
              onClick={() => setIsInfoOpen(true)}
              title="System Manual & Info Hub"
              className="w-8.5 h-8.5 rounded-full bg-white hover:bg-slate-50 flex items-center justify-center cursor-pointer transition-all border border-slate-100 text-slate-600 hover:text-indigo-600"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <div className="w-8.5 h-8.5 rounded-full bg-white hover:bg-slate-50 flex items-center justify-center cursor-pointer transition-all border border-slate-100 text-slate-600 hover:text-indigo-600">
              <Bell className="w-4 h-4" />
            </div>
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)} 
              className={`w-8.5 h-8.5 rounded-full flex items-center justify-center cursor-pointer transition-all border border-slate-100 text-slate-600 hover:text-indigo-600 ${isMenuOpen ? 'bg-indigo-50 border-indigo-200 text-indigo-600' : 'bg-white hover:bg-slate-50'}`}
            >
              {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* DOUBLE-LAYER PULL DOWN MENU */}
        <AnimatePresence>
          {isMenuOpen && (
            <>
              {/* Overlay Backdrop */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setIsMenuOpen(false)}
                className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm z-30"
              />

              {/* The Pull-Down Container */}
              <motion.div
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -100, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute top-[65px] left-0 right-0 bg-white border-b border-slate-200/80 shadow-2xl z-40 rounded-b-3xl overflow-hidden flex flex-col font-semibold"
              >
                
                {/* LAYER 1: CATEGORY SELECTION (PULL-DOWN TAB HEADER) */}
                <div className="bg-slate-50 border-b border-slate-100 px-5 py-2 grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveCategory('pages')}
                    className={`py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      activeCategory === 'pages' 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Wallet className="w-3.5 h-3.5" /> Pagina's
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveCategory('networks')}
                    className={`py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      activeCategory === 'networks' 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Globe className="w-3.5 h-3.5" /> Netwerken
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveCategory('nodes')}
                    className={`py-2 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center justify-center gap-1.5 ${
                      activeCategory === 'nodes' 
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-100' 
                        : 'text-slate-500 hover:text-slate-800 hover:bg-slate-100'
                    }`}
                  >
                    <Server className="w-3.5 h-3.5" /> Noyes Peer Nodes
                  </button>
                </div>

                {/* LAYER 2: DYNAMIC DETAILED SELECTION */}
                <div className="p-5 max-h-[350px] overflow-y-auto bg-white">
                  
                  {/* --- SUB-VIEW: APP PAGES --- */}
                  {activeCategory === 'pages' && (
                    <div className="grid grid-cols-2 gap-2.5">
                      <PageMenuItem 
                        icon={<Wallet className="w-4 h-4 text-emerald-600" />}
                        bgColor="bg-emerald-50"
                        title="Core Wallet"
                        desc="Beheer EUR-S & BTC"
                        active={activeTab === 'wallet'}
                        onClick={() => handlePageSelect('wallet')}
                      />
                      <PageMenuItem 
                        icon={<Zap className="w-4 h-4 text-indigo-600" />}
                        bgColor="bg-indigo-50"
                        title="Noyes L2 Hub"
                        desc="Connect & Peer Nodes"
                        active={activeTab === 'noyes'}
                        onClick={() => handlePageSelect('noyes')}
                      />
                      <PageMenuItem 
                        icon={<ArrowLeftRight className="w-4 h-4 text-sky-600" />}
                        bgColor="bg-sky-50"
                        title="Swap Engine"
                        desc="Instant Swap Tokens"
                        active={activeTab === 'swap'}
                        onClick={() => handlePageSelect('swap')}
                      />
                      <PageMenuItem 
                        icon={<Landmark className="w-4 h-4 text-purple-600" />}
                        bgColor="bg-purple-50"
                        title="IBAN Off-ramp"
                        desc="Bank overschrijving"
                        active={activeTab === 'offramp'}
                        onClick={() => handlePageSelect('offramp')}
                      />
                      <PageMenuItem 
                        icon={<Cpu className="w-4 h-4 text-amber-600" />}
                        bgColor="bg-amber-50"
                        title="Contracts"
                        desc="Smart Contract Deployer"
                        active={activeTab === 'deploy'}
                        onClick={() => handlePageSelect('deploy')}
                      />
                      <PageMenuItem 
                        icon={<Anchor className="w-4 h-4 text-rose-600" />}
                        bgColor="bg-rose-50"
                        title="Sovereign Dubai"
                        desc="VIP Premium Services"
                        active={activeTab === 'dubai'}
                        onClick={() => handlePageSelect('dubai')}
                      />
                      <PageMenuItem 
                        icon={<Landmark className="w-4 h-4 text-blue-600" />}
                        bgColor="bg-blue-50"
                        title="Sovereign Reserves"
                        desc="Proof of Reserve & Mint/Burn"
                        active={activeTab === 'reserves'}
                        onClick={() => handlePageSelect('reserves')}
                      />
                      <PageMenuItem 
                        icon={<Link2 className="w-4 h-4 text-sky-600 animate-pulse" />}
                        bgColor="bg-sky-50"
                        title="WalletConnect"
                        desc="Web3 dApp Bridge v2"
                        active={activeTab === 'walletconnect'}
                        onClick={() => handlePageSelect('walletconnect')}
                      />
                      <div className="col-span-2 pt-1.5 border-t border-slate-100 mt-1">
                        <PageMenuItem 
                          icon={<Settings className="w-4 h-4 text-slate-600" />}
                          bgColor="bg-slate-100"
                          title="Systeeminstellingen"
                          desc="Sleutelbeheer & Beveiliging"
                          active={activeTab === 'settings'}
                          onClick={() => handlePageSelect('settings')}
                        />
                      </div>
                    </div>
                  )}

                  {/* --- SUB-VIEW: BLOCKCHAIN NETWORKS --- */}
                  {activeCategory === 'networks' && (
                    <div className="space-y-2">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block mb-1">
                        Selecteer Actief Netwerk
                      </span>
                      {NETWORKS.map((network) => {
                        const isCurrent = currentNetwork.chainId === network.chainId;
                        return (
                          <div
                            key={network.chainId}
                            onClick={() => handleNetworkSelect(network)}
                            className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                              isCurrent 
                                ? 'bg-indigo-50/55 border-indigo-200 shadow-sm' 
                                : 'bg-slate-50/60 border-slate-100 hover:bg-slate-50'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className={`w-8.5 h-8.5 rounded-xl flex items-center justify-center ${
                                isCurrent ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'
                              }`}>
                                <Globe className="w-4 h-4" />
                              </div>
                              <div>
                                <span className="text-xs font-extrabold text-slate-800 block">
                                  {network.name === 'Noyes Chain' ? 'Noyes Network' : network.name}
                                </span>
                                <span className="text-[9px] font-bold text-slate-400 font-mono">
                                  ChainID: {network.chainId} • Cur: {network.currency}
                                </span>
                              </div>
                            </div>
                            {isCurrent && (
                              <div className="w-6 h-6 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center">
                                <Check className="w-3.5 h-3.5" />
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* --- SUB-VIEW: NOYES PEER NODES QUICK CHECK --- */}
                  {activeCategory === 'nodes' && (
                    <div className="space-y-3">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                          Noyes Peer status ({menuNodes.length})
                        </span>
                        <button
                          onClick={handleMenuPing}
                          disabled={isMenuPinging}
                          className="text-[9px] font-black uppercase text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-2 py-1 rounded-lg transition-all flex items-center gap-1"
                        >
                          <Activity className={`w-3 h-3 ${isMenuPinging ? 'animate-spin' : ''}`} />
                          {isMenuPinging ? 'PINGEN...' : 'PING PEERS'}
                        </button>
                      </div>

                      <div className="space-y-1.5 max-h-48 overflow-y-auto">
                        {menuNodes.map((node, i) => (
                          <div 
                            key={i}
                            className="bg-slate-50 p-2 px-3 rounded-xl border border-slate-100 flex justify-between items-center"
                          >
                            <span className="text-[11px] font-bold text-slate-700 font-mono flex items-center gap-1.5">
                              <span className={`w-1.5 h-1.5 rounded-full ${node.status === 'connected' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-400'}`} />
                              {node.name}
                            </span>
                            <span className="text-[10px] text-slate-500 font-mono">{node.ping}ms</span>
                          </div>
                        ))}
                      </div>

                      <div 
                        onClick={() => handlePageSelect('noyes')}
                        className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-xl cursor-pointer hover:bg-indigo-100/60 transition-all flex justify-between items-center"
                      >
                        <span className="text-[9px] font-extrabold text-indigo-950 uppercase tracking-wider">
                          Open Volledig Noyes Node Panel
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-indigo-600" />
                      </div>
                    </div>
                  )}

                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto pb-24 scrollbar-hide bg-slate-50">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-100 px-3 py-3 flex justify-between items-center z-20 shadow-lg">
          <NavButton 
            icon={<Wallet className="w-5 h-5" />} 
            label="Wallet" 
            isActive={activeTab === 'wallet'} 
            onClick={() => onTabChange('wallet')} 
          />
          <NavButton 
            icon={<Zap className="w-5 h-5" />} 
            label="Noyes L2" 
            isActive={activeTab === 'noyes'} 
            onClick={() => onTabChange('noyes')} 
          />
          <NavButton 
            icon={<ArrowLeftRight className="w-5 h-5" />} 
            label="Swap" 
            isActive={activeTab === 'swap'} 
            onClick={() => onTabChange('swap')} 
          />
          <NavButton 
            icon={<Landmark className="w-5 h-5" />} 
            label="Off-ramp" 
            isActive={activeTab === 'offramp'} 
            onClick={() => onTabChange('offramp')} 
          />
          <NavButton 
            icon={<Cpu className="w-5 h-5" />} 
            label="Deploy" 
            isActive={activeTab === 'deploy'} 
            onClick={() => onTabChange('deploy')} 
          />
          <NavButton 
            icon={<Settings className="w-5 h-5" />} 
            label="Settings" 
            isActive={activeTab === 'settings'} 
            onClick={() => onTabChange('settings')} 
          />
        </nav>

        {/* System Information & Onboarding Guide Popup */}
        <InfoPopup isOpen={isInfoOpen} onClose={() => setIsInfoOpen(false)} />
      </div>
    </div>
  );
}

function NavButton({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 transition-all duration-150 flex-1 ${isActive ? 'text-indigo-600 scale-105' : 'text-slate-400 hover:text-slate-600'}`}
    >
      {icon}
      <span className="text-[9px] font-bold tracking-wide uppercase">{label}</span>
    </button>
  );
}

interface PageMenuItemProps {
  icon: React.ReactNode;
  bgColor: string;
  title: string;
  desc: string;
  active: boolean;
  onClick: () => void;
}

function PageMenuItem({ icon, bgColor, title, desc, active, onClick }: PageMenuItemProps) {
  return (
    <div
      onClick={onClick}
      className={`p-3 rounded-2xl border cursor-pointer flex items-start gap-2.5 transition-all ${
        active 
          ? 'bg-indigo-50 border-indigo-150 shadow-sm' 
          : 'bg-slate-50/60 border-slate-100 hover:bg-slate-50'
      }`}
    >
      <div className={`w-8.5 h-8.5 rounded-xl ${bgColor} flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm`}>
        {icon}
      </div>
      <div>
        <span className="text-[11px] font-extrabold text-slate-800 block leading-tight">{title}</span>
        <span className="text-[9px] font-bold text-slate-400 block mt-0.5 leading-tight">{desc}</span>
      </div>
    </div>
  );
}
