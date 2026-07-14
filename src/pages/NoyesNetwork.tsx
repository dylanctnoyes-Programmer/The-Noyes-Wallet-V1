import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Server, 
  Activity, 
  Wifi, 
  Globe, 
  RefreshCw, 
  Send, 
  ArrowDownLeft, 
  ArrowUpRight, 
  Plus, 
  QrCode, 
  Check, 
  AlertCircle, 
  Copy, 
  Database, 
  Zap,
  Info,
  ChevronRight,
  Shield,
  Coins
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

interface PeerNode {
  id: string;
  name: string;
  ip: string;
  type: 'Validator' | 'Full Node' | 'Gateway' | 'Bridge';
  location: string;
  status: 'connected' | 'syncing' | 'offline';
  ping: number;
  blockHeight: number;
  stakedAmount?: number;
}

export function NoyesNetwork() {
  const { balances, prices, addresses, addTransaction, sendAssets, receiveAssets } = useWallet();

  // Initial nodes
  const [nodes, setNodes] = useState<PeerNode[]>([
    {
      id: 'node-1',
      name: 'Noyes-Validator-NL01',
      ip: '85.214.90.9',
      type: 'Validator',
      location: 'Amsterdam, NL',
      status: 'connected',
      ping: 12,
      blockHeight: 1209481,
      stakedAmount: 450000
    },
    {
      id: 'node-2',
      name: 'Noyes-Validator-DXB02',
      ip: '92.110.15.22',
      type: 'Validator',
      location: 'Dubai, UAE',
      status: 'connected',
      ping: 84,
      blockHeight: 1209481,
      stakedAmount: 820000
    },
    {
      id: 'node-3',
      name: 'Noyes-Sovereign-Bridge',
      ip: '144.90.9.12',
      type: 'Bridge',
      location: 'Zurich, CH',
      status: 'connected',
      ping: 24,
      blockHeight: 1209480
    },
    {
      id: 'node-4',
      name: 'Noyes-Fullnode-US03',
      ip: '198.51.100.9',
      type: 'Full Node',
      location: 'New York, US',
      status: 'connected',
      ping: 98,
      blockHeight: 1209481
    },
    {
      id: 'node-5',
      name: 'Noyes-Light-SG04',
      ip: '203.0.113.90',
      type: 'Full Node',
      location: 'Singapore, SG',
      status: 'syncing',
      ping: 145,
      blockHeight: 1209479
    }
  ]);

  // General Network Status State
  const [networkConnected, setNetworkConnected] = useState(true);
  const [isPingingAll, setIsPingingAll] = useState(false);
  const [networkStats, setNetworkStats] = useState({
    avgPing: 72,
    totalNodes: 5,
    tps: 4.5,
    currentBlock: 1209481
  });

  // Node creation form
  const [isAddNodeOpen, setIsAddNodeOpen] = useState(false);
  const [newNodeName, setNewNodeName] = useState('');
  const [newNodeIp, setNewNodeIp] = useState('');
  const [newNodeType, setNewNodeType] = useState<'Validator' | 'Full Node'>('Full Node');
  const [newNodeLocation, setNewNodeLocation] = useState('');
  const [addNodeError, setAddNodeError] = useState('');

  // Transfer state
  const [sendStep, setSendStep] = useState<'form' | 'processing' | 'success'>('form');
  const [sendAmount, setSendAmount] = useState('');
  const [recipientAddress, setRecipientAddress] = useState('');
  const [selectedNodeId, setSelectedNodeId] = useState('node-1');
  const [transferAsset, setTransferAsset] = useState<'VBTC' | 'EUR-S'>('VBTC');
  const [sendError, setSendError] = useState('');
  const [txDetails, setTxDetails] = useState({ txHash: '', fee: 0, nodeName: '' });

  // Faucet state
  const [isFaucetLoading, setIsFaucetLoading] = useState(false);
  const [faucetSuccess, setFaucetSuccess] = useState(false);

  // Staking simulation
  const [selectedStakingNode, setSelectedStakingNode] = useState<PeerNode | null>(null);
  const [stakeAmount, setStakeAmount] = useState('');
  const [stakingError, setStakingError] = useState('');
  const [stakingSuccess, setStakingSuccess] = useState(false);

  // Active receive info
  const [copiedAddress, setCopiedAddress] = useState(false);

  // Simulate Block updates
  useEffect(() => {
    if (!networkConnected) return;
    const interval = setInterval(() => {
      setNetworkStats(prev => {
        const nextBlock = prev.currentBlock + 1;
        setNodes(currNodes => currNodes.map(n => {
          if (n.status === 'connected') {
            return { ...n, blockHeight: nextBlock };
          }
          if (n.status === 'syncing' && Math.random() > 0.5) {
            return { ...n, blockHeight: nextBlock - 1 };
          }
          return n;
        }));
        return {
          ...prev,
          currentBlock: nextBlock,
          tps: parseFloat((Math.random() * 8 + 1).toFixed(1))
        };
      });
    }, 8000);

    return () => clearInterval(interval);
  }, [networkConnected]);

  // Ping nodes simulation
  const pingAllNodes = () => {
    setIsPingingAll(true);
    setTimeout(() => {
      let totalPing = 0;
      let connectedCount = 0;
      setNodes(prev => prev.map(node => {
        if (node.status === 'offline') return node;
        const delta = Math.floor(Math.random() * 30) - 15;
        const nextPing = Math.max(5, node.ping + delta);
        totalPing += nextPing;
        connectedCount++;
        return { ...node, ping: nextPing };
      }));
      setNetworkStats(prev => ({
        ...prev,
        avgPing: connectedCount > 0 ? Math.round(totalPing / connectedCount) : 0
      }));
      setIsPingingAll(false);
    }, 15000);
  };

  // Add custom Node handler
  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNodeName.trim()) {
      setAddNodeError('Vul een nodenaam in');
      return;
    }
    if (!newNodeIp.trim()) {
      setAddNodeError('Vul een IP adres in');
      return;
    }
    if (!newNodeLocation.trim()) {
      setAddNodeError('Vul een locatie in');
      return;
    }

    const newNode: PeerNode = {
      id: `custom-node-${Date.now()}`,
      name: newNodeName,
      ip: newNodeIp,
      type: newNodeType,
      location: newNodeLocation,
      status: 'connected',
      ping: Math.floor(Math.random() * 50) + 15,
      blockHeight: networkStats.currentBlock
    };

    setNodes(prev => [...prev, newNode]);
    setNetworkStats(prev => ({ ...prev, totalNodes: prev.totalNodes + 1 }));
    
    // Clear inputs
    setNewNodeName('');
    setNewNodeIp('');
    setNewNodeLocation('');
    setAddNodeError('');
    setIsAddNodeOpen(false);
  };

  // Delete node handler
  const handleDeleteNode = (id: string) => {
    setNodes(prev => prev.filter(n => n.id !== id));
    setNetworkStats(prev => ({ ...prev, totalNodes: prev.totalNodes - 1 }));
  };

  // Send Money Handler specifically for Noyes Network
  const handleNoyesSend = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(sendAmount);
    if (isNaN(amount) || amount <= 0) {
      setSendError('Voer een geldige hoeveelheid in');
      return;
    }
    if (!recipientAddress.trim()) {
      setSendError('Voer een ontvangstadres in');
      return;
    }
    if (balances[transferAsset] < amount) {
      setSendError(`Onvoldoende ${transferAsset} saldo.`);
      return;
    }

    setSendError('');
    setSendStep('processing');

    const routingNode = nodes.find(n => n.id === selectedNodeId) || nodes[0];
    const generatedHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    const txFee = transferAsset === 'VBTC' ? 0.00005 : 0.05;

    setTimeout(() => {
      // Execute local subtraction in context
      sendAssets(transferAsset, amount, recipientAddress);
      
      setTxDetails({
        txHash: generatedHash,
        fee: txFee,
        nodeName: routingNode.name
      });
      setSendStep('success');
    }, 2000);
  };

  // Faucet request Handler
  const handleFaucetRequest = () => {
    setIsFaucetLoading(true);
    setFaucetSuccess(false);

    setTimeout(() => {
      receiveAssets('VBTC', 0.25);
      setIsFaucetLoading(false);
      setFaucetSuccess(true);
      setTimeout(() => setFaucetSuccess(false), 4000);
    }, 1500);
  };

  // Staking handler
  const handleStakingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amount = parseFloat(stakeAmount);
    if (isNaN(amount) || amount <= 0) {
      setStakingError('Voer een geldig getal in');
      return;
    }
    if (balances.VBTC < amount) {
      setStakingError('Onvoldoende VBTC om te staken');
      return;
    }

    setStakingError('');
    
    // Deduct VBTC and log
    sendAssets('VBTC', amount, `Staking Contract (${selectedStakingNode?.name})`);
    
    setNodes(prev => prev.map(n => {
      if (n.id === selectedStakingNode?.id) {
        return { ...n, stakedAmount: (n.stakedAmount || 0) + amount };
      }
      return n;
    }));

    setStakingSuccess(true);
    setTimeout(() => {
      setStakingSuccess(false);
      setStakeAmount('');
      setSelectedStakingNode(null);
    }, 2500);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Network Hero Card */}
      <div className="bg-slate-950 text-white rounded-3xl p-5 border border-slate-900 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 w-24 h-24 bg-indigo-600/20 blur-xl rounded-full" />
        <div className="absolute left-1/3 bottom-0 w-20 h-20 bg-emerald-500/10 blur-xl rounded-full" />
        
        <div className="flex justify-between items-start mb-4">
          <div className="space-y-1">
            <span className="text-[10px] font-extrabold text-indigo-400 uppercase tracking-widest block">Blockchain Connection Hub</span>
            <h2 className="text-lg font-black tracking-tight text-white flex items-center gap-1.5">
              Noyes Network (L2) <Zap className="w-4 h-4 text-amber-400 animate-pulse" />
            </h2>
          </div>
          <button
            onClick={() => setNetworkConnected(!networkConnected)}
            className={`px-3 py-1.5 rounded-full font-bold text-[10px] tracking-wide uppercase transition-all ${
              networkConnected 
                ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
            }`}
          >
            {networkConnected ? 'ONLINE (SYNCED)' : 'VERBINDING VERBROKEN'}
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2 pt-3 border-t border-white/5 text-center">
          <div>
            <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Avg Ping</span>
            <span className="text-xs font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <Activity className="w-3.5 h-3.5 text-indigo-400" /> {networkConnected ? `${networkStats.avgPing}ms` : '-'}
            </span>
          </div>
          <div>
            <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Actieve Peers</span>
            <span className="text-xs font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <Globe className="w-3.5 h-3.5 text-indigo-400" /> {networkConnected ? networkStats.totalNodes : 0}
            </span>
          </div>
          <div>
            <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Block Height</span>
            <span className="text-xs font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <Database className="w-3.5 h-3.5 text-indigo-400" /> {networkConnected ? networkStats.currentBlock : '-'}
            </span>
          </div>
          <div>
            <span className="block text-[8px] font-extrabold text-slate-500 uppercase tracking-wider">Live TPS</span>
            <span className="text-xs font-mono font-bold text-white flex items-center justify-center gap-0.5 mt-0.5">
              <Zap className="w-3.5 h-3.5 text-amber-400" /> {networkConnected ? networkStats.tps : 0}
            </span>
          </div>
        </div>
      </div>

      {/* VBTC & EUR-S Noyes Balance Display */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col justify-between h-24">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Noyes VBTC Balance</span>
            <Coins className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <p className="text-lg font-black text-slate-900 font-mono tracking-tight">{balances.VBTC} VBTC</p>
            <p className="text-[10px] text-slate-400 font-bold">€ {(balances.VBTC * prices.VBTC).toFixed(2)}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-100 p-4 shadow-sm flex flex-col justify-between h-24">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Noyes EUR-S Balance</span>
            <span className="w-4.5 h-4.5 rounded-full bg-slate-900 text-[10px] font-black text-white flex items-center justify-center">€</span>
          </div>
          <div>
            <p className="text-lg font-black text-slate-900 font-mono tracking-tight">€ {balances['EUR-S'].toFixed(2)}</p>
            <p className="text-[10px] text-slate-400 font-bold">1.00 EUR-S = € 1.00</p>
          </div>
        </div>
      </div>

      {/* Noyes Faucet Utility Card */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-4.5 space-y-3 font-semibold shadow-sm">
        <div className="flex items-center gap-2">
          <Zap className="w-4.5 h-4.5 text-indigo-600 animate-pulse" />
          <h3 className="text-xs font-extrabold text-indigo-950 uppercase tracking-wider">
            Noyes Network VBTC Faucet
          </h3>
        </div>
        <p className="text-[10px] text-indigo-900 leading-relaxed font-medium">
          Vraag gratis test VBTC-fondsen aan bij de aangesloten validator-nodes om transacties op de Noyes Chain te simuleren.
        </p>
        <button
          onClick={handleFaucetRequest}
          disabled={isFaucetLoading || !networkConnected}
          className={`w-full font-extrabold py-2.5 rounded-xl text-[10px] uppercase tracking-wider transition-all shadow-sm ${
            !networkConnected 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100 active:scale-[0.97]'
          }`}
        >
          {isFaucetLoading ? (
            <span className="flex items-center justify-center gap-2">
              <RefreshCw className="w-3.5 h-3.5 animate-spin" /> MINTEN VAN FONDEN...
            </span>
          ) : 'VRAAG 0.25 VBTC AAN'}
        </button>

        <AnimatePresence>
          {faucetSuccess && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="p-3 bg-emerald-500/10 text-emerald-800 rounded-xl flex items-center gap-2 text-[10px] font-bold border border-emerald-500/20"
            >
              <Check className="w-3.5 h-3.5 text-emerald-600" />
              <span>0.25 VBTC succesvol bijgeschreven via Noyes-Validator-NL01 node!</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nodes list & Connection hub */}
      <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
        <div className="flex justify-between items-center">
          <div className="space-y-0.5">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Server className="w-4 h-4 text-indigo-600" /> Aangesloten Peer Nodes ({nodes.length})
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Beheer en ping actieve netwerknodes</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={pingAllNodes}
              disabled={isPingingAll || !networkConnected}
              className="p-2 bg-indigo-50 hover:bg-indigo-100 rounded-xl text-indigo-600 transition-all shadow-sm active:scale-95"
              title="Ping alle nodes"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isPingingAll ? 'animate-spin' : ''}`} />
            </button>
            <button
              onClick={() => setIsAddNodeOpen(!isAddNodeOpen)}
              className="p-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white transition-all shadow-md active:scale-95"
              title="Voeg custom node toe"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Add custom node Form */}
        <AnimatePresence>
          {isAddNodeOpen && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleAddNode}
              className="bg-slate-50 border border-slate-100 rounded-2xl p-4 space-y-3"
            >
              <span className="text-[10px] font-extrabold text-indigo-950 uppercase tracking-wider block">Nieuwe Node Registreren</span>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase">Node Naam</label>
                  <input
                    type="text"
                    placeholder="bijv. Noyes-Zurich"
                    value={newNodeName}
                    onChange={(e) => setNewNodeName(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-100 bg-white rounded-xl outline-none focus:border-indigo-500 font-semibold"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase">IP-Adres</label>
                  <input
                    type="text"
                    placeholder="bijv. 192.168.1.9"
                    value={newNodeIp}
                    onChange={(e) => setNewNodeIp(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-100 bg-white rounded-xl outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase">Node Type</label>
                  <select
                    value={newNodeType}
                    onChange={(e: any) => setNewNodeType(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-100 bg-white rounded-xl outline-none focus:border-indigo-500 font-semibold"
                  >
                    <option value="Full Node">Full Node</option>
                    <option value="Validator">Validator</option>
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase">Regio / Locatie</label>
                  <input
                    type="text"
                    placeholder="bijv. Zurich, CH"
                    value={newNodeLocation}
                    onChange={(e) => setNewNodeLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-100 bg-white rounded-xl outline-none focus:border-indigo-500 font-semibold"
                  />
                </div>
              </div>

              {addNodeError && (
                <div className="text-[10px] text-rose-500 font-bold flex items-center gap-1.5 pt-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {addNodeError}
                </div>
              )}

              <div className="flex gap-2 pt-2 text-[10px] font-bold uppercase tracking-wide">
                <button
                  type="submit"
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-xl transition-all shadow-sm"
                >
                  Registreren & Verbinden
                </button>
                <button
                  type="button"
                  onClick={() => setIsAddNodeOpen(false)}
                  className="bg-slate-200 hover:bg-slate-300 text-slate-600 px-4 py-2 rounded-xl transition-all"
                >
                  Annuleer
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Nodes List */}
        <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
          {nodes.map(node => (
            <div 
              key={node.id}
              className="bg-slate-50 hover:bg-slate-100/70 p-3 rounded-2xl border border-slate-100 flex items-center justify-between transition-all"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                  node.type === 'Validator' ? 'bg-amber-50 text-amber-600' :
                  node.type === 'Bridge' ? 'bg-indigo-50 text-indigo-600' :
                  'bg-slate-100 text-slate-500'
                }`}>
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-extrabold text-slate-800">{node.name}</span>
                    <span className="text-[8px] font-extrabold text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-100 uppercase">
                      {node.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[9px] text-slate-400 mt-0.5 font-medium">
                    <span className="font-mono">{node.ip}</span>
                    <span>•</span>
                    <span>{node.location}</span>
                  </div>
                </div>
              </div>

              <div className="text-right flex items-center gap-3">
                <div>
                  <span className="text-[10px] font-mono font-bold text-slate-700 block">#{node.blockHeight}</span>
                  <div className="flex items-center justify-end gap-1.5 mt-0.5">
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      !networkConnected ? 'bg-slate-300' :
                      node.status === 'connected' ? 'bg-emerald-500 animate-pulse' :
                      node.status === 'syncing' ? 'bg-amber-400' : 'bg-slate-300'
                    }`} />
                    <span className="text-[9px] text-slate-400 font-mono">
                      {networkConnected ? `${node.ping}ms` : 'offline'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1.5">
                  {node.type === 'Validator' && (
                    <button
                      onClick={() => setSelectedStakingNode(node)}
                      className="p-1.5 bg-indigo-50 hover:bg-indigo-100 rounded-lg text-indigo-600 transition-all text-[9px] font-extrabold tracking-wider uppercase"
                      title="Stake VBTC"
                    >
                      STAKE
                    </button>
                  )}
                  {node.id.startsWith('custom-') && (
                    <button
                      onClick={() => handleDeleteNode(node.id)}
                      className="text-rose-500 hover:bg-rose-50 p-1.5 rounded-lg transition-all"
                      title="Verwijder Node"
                    >
                      ×
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staking Simulation Modal */}
      <AnimatePresence>
        {selectedStakingNode && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-slate-100 p-6 w-full max-w-sm space-y-4 shadow-2xl font-semibold"
            >
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2">
                  <Coins className="w-5 h-5 text-indigo-600" />
                  <span className="text-sm font-extrabold text-slate-900">Validator Staking</span>
                </div>
                <button
                  onClick={() => setSelectedStakingNode(null)}
                  className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-slate-600 transition-all"
                >
                  ×
                </button>
              </div>

              <div className="p-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-xs space-y-1">
                <p className="font-extrabold text-slate-800">Node: {selectedStakingNode.name}</p>
                <p className="text-[10px] text-slate-400">Locatie: {selectedStakingNode.location}</p>
                <p className="text-[10px] text-indigo-600">Reeds Gestaakt door community: {(selectedStakingNode.stakedAmount || 0).toLocaleString()} VBTC</p>
              </div>

              {stakingSuccess ? (
                <div className="p-4 bg-emerald-50 border border-emerald-100 text-emerald-800 rounded-2xl flex flex-col items-center justify-center text-center gap-1.5 py-6">
                  <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-1">
                    <Check className="w-6 h-6" />
                  </div>
                  <p className="font-black text-xs uppercase tracking-wider text-emerald-700">STAKING SUCCESVOL!</p>
                  <p className="text-[10px] text-emerald-600 font-medium">Uw VBTC is nu gedelegeerd aan de validator node en verdient een geschatte 6.5% APR.</p>
                </div>
              ) : (
                <form onSubmit={handleStakingSubmit} className="space-y-4 text-xs">
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Aantal VBTC te staken</label>
                      <span className="text-[10px] text-slate-400 font-bold">Saldo: {balances.VBTC} VBTC</span>
                    </div>
                    <div className="relative">
                      <input
                        type="number"
                        step="any"
                        placeholder="0.00"
                        value={stakeAmount}
                        onChange={(e) => setStakeAmount(e.target.value)}
                        className="w-full pl-3 pr-16 py-2.5 border border-slate-100 rounded-xl bg-slate-50 text-xs font-bold outline-none focus:bg-white focus:border-indigo-500"
                      />
                      <button
                        type="button"
                        onClick={() => setStakeAmount(balances.VBTC.toString())}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-1 rounded-md"
                      >
                        MAX
                      </button>
                    </div>
                  </div>

                  {stakingError && (
                    <div className="text-[10px] text-rose-500 font-bold flex items-center gap-1.5">
                      <AlertCircle className="w-3.5 h-3.5" /> {stakingError}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3 rounded-xl text-xs tracking-wider uppercase shadow-md transition-all active:scale-[0.98]"
                  >
                    Delegeer Fondsen
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* SEND & RECEIVE FUNCTIONAL SECTION FOR NOYES NETWORK */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* --- SEND ON NOYES NETWORK PANEL --- */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
          <div className="space-y-0.5">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Send className="w-4 h-4 text-indigo-600" /> Noyes Transactie Verzenden
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Verstuur direct tokens via Noyes Chain nodes</p>
          </div>

          {sendStep === 'form' && (
            <form onSubmit={handleNoyesSend} className="space-y-3.5 text-xs">
              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                  Kies Asset
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['VBTC', 'EUR-S'] as const).map((token) => (
                    <button
                      key={token}
                      type="button"
                      onClick={() => setTransferAsset(token)}
                      className={`py-2 rounded-xl border text-[10px] font-extrabold transition-all ${
                        transferAsset === token 
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-md' 
                          : 'border-slate-100 text-slate-700 bg-slate-50'
                      }`}
                    >
                      {token}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Routeren via Node
                </label>
                <select
                  value={selectedNodeId}
                  onChange={(e) => setSelectedNodeId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-100 bg-slate-50 rounded-xl outline-none focus:bg-white focus:border-indigo-500 font-semibold text-slate-700"
                >
                  {nodes.map(n => (
                    <option key={n.id} value={n.id}>{n.name} ({n.ping}ms • {n.type})</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                  Ontvanger Adres
                </label>
                <input
                  type="text"
                  placeholder="bijv: aegis1... of bc1q..."
                  value={recipientAddress}
                  onChange={(e) => setRecipientAddress(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-100 bg-slate-50 rounded-xl outline-none focus:bg-white focus:border-indigo-500 font-mono text-slate-700"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">Hoeveelheid</label>
                  <span className="text-[9px] text-indigo-600 font-extrabold">Saldo: {balances[transferAsset]} {transferAsset}</span>
                </div>
                <div className="relative">
                  <input
                    type="number"
                    step="any"
                    placeholder="0.00"
                    value={sendAmount}
                    onChange={(e) => setSendAmount(e.target.value)}
                    className="w-full pl-3 pr-16 py-2 border border-slate-100 bg-slate-50 rounded-xl outline-none focus:bg-white focus:border-indigo-500 font-bold"
                  />
                  <button
                    type="button"
                    onClick={() => setSendAmount(balances[transferAsset].toString())}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-[9px] font-extrabold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded"
                  >
                    MAX
                  </button>
                </div>
              </div>

              {sendError && (
                <div className="text-[10px] text-rose-500 font-bold flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {sendError}
                </div>
              )}

              <button
                type="submit"
                disabled={!networkConnected}
                className={`w-full font-extrabold py-3 rounded-xl text-[10px] uppercase tracking-wider transition-all shadow-md ${
                  !networkConnected 
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-100'
                }`}
              >
                Transactie Verzenden via Noyes Chain
              </button>
            </form>
          )}

          {sendStep === 'processing' && (
            <div className="p-8 flex flex-col items-center justify-center text-center space-y-4">
              <RefreshCw className="w-10 h-10 text-indigo-600 animate-spin" />
              <div className="space-y-1">
                <p className="font-extrabold text-slate-800 text-xs">Transactie in verwerking...</p>
                <p className="text-[9px] text-slate-400 font-medium leading-relaxed">
                  Handtekening verifiëren op Noyes-Validator node. Multi-sig cryptografische bewijzen genereren...
                </p>
              </div>
            </div>
          )}

          {sendStep === 'success' && (
            <div className="p-4 space-y-4">
              <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 flex flex-col items-center text-center gap-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="font-black text-xs uppercase tracking-wider text-emerald-800">Transactie Verzonden!</h4>
                <p className="text-[9px] text-emerald-600 font-medium">
                  Transactie is succesvol goedgekeurd door validator en toegevoegd aan blok #{networkStats.currentBlock}.
                </p>
              </div>

              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4.5 space-y-2 text-[10px] text-slate-600">
                <div className="flex justify-between">
                  <span>Gerouteerd via:</span>
                  <span className="font-bold text-slate-800">{txDetails.nodeName}</span>
                </div>
                <div className="flex justify-between">
                  <span>Netwerkkosten (Gas):</span>
                  <span className="font-bold text-slate-800">{txDetails.fee} {transferAsset}</span>
                </div>
                <div className="space-y-1 pt-1.5 border-t border-slate-200/60 font-mono">
                  <span className="block text-[8px] text-slate-400 font-bold uppercase">TRANSACTIE HASH:</span>
                  <div className="bg-white border border-slate-200/50 p-2 rounded-lg break-all text-[8px] text-indigo-600 select-all">
                    {txDetails.txHash}
                  </div>
                </div>
              </div>

              <button
                onClick={() => {
                  setSendAmount('');
                  setRecipientAddress('');
                  setSendStep('form');
                }}
                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-2.5 rounded-xl text-[10px] uppercase tracking-wider transition-all"
              >
                Nieuwe Transactie Maken
              </button>
            </div>
          )}
        </div>

        {/* --- RECEIVE ON NOYES NETWORK PANEL --- */}
        <div className="bg-white rounded-3xl border border-slate-100 p-5 space-y-4 shadow-sm font-semibold">
          <div className="space-y-0.5">
            <h3 className="text-xs font-extrabold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <QrCode className="w-4 h-4 text-indigo-600" /> Noyes Transactie Ontvangen
            </h3>
            <p className="text-[10px] text-slate-400 font-medium">Ontvang VBTC of EUR-S direct in uw Noyes-portemonnee</p>
          </div>

          <div className="flex flex-col items-center justify-center p-3 text-center space-y-4">
            {/* Visual Custom QR code for high-fidelity feel */}
            <div className="relative bg-slate-50 border border-slate-200/60 p-4 rounded-3xl shadow-inner flex items-center justify-center w-40 h-40">
              <div className="grid grid-cols-5 gap-1.5 opacity-80">
                {Array.from({ length: 25 }).map((_, i) => (
                  <div 
                    key={i} 
                    className={`w-5 h-5 rounded-md ${
                      i === 0 || i === 4 || i === 20 || i === 24 || i === 6 || i === 8 || i === 12 || i === 16 || i === 18
                        ? 'bg-indigo-600' 
                        : (i % 3 === 0 || i % 7 === 0) 
                          ? 'bg-slate-900' 
                          : 'bg-white border border-slate-100'
                    }`} 
                  />
                ))}
              </div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-8 h-8 bg-white border border-indigo-100 rounded-xl flex items-center justify-center shadow-md">
                  <Zap className="w-4.5 h-4.5 text-indigo-600 animate-pulse" />
                </div>
              </div>
            </div>

            <div className="space-y-1.5 w-full">
              <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-wider">Uw Noyes Chain (Aegis) Ontvangstadres</span>
              <div className="bg-slate-50 border border-slate-100 p-3 rounded-2xl flex items-center justify-between gap-3 font-mono text-[10px] text-slate-700 select-all overflow-x-auto w-full">
                <span className="break-all whitespace-nowrap">{addresses.Aegis}</span>
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(addresses.Aegis);
                    setCopiedAddress(true);
                    setTimeout(() => setCopiedAddress(false), 2000);
                  }}
                  className="p-1 hover:bg-slate-200 rounded text-slate-500 hover:text-indigo-600 transition-all flex-shrink-0"
                  title="Kopieer Adres"
                >
                  {copiedAddress ? (
                    <span className="text-[9px] font-bold text-emerald-600">Gekopieerd!</span>
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <div className="bg-indigo-50/50 border border-indigo-100/40 p-3 rounded-2xl flex items-start gap-2.5 text-left text-[10px] text-indigo-950 font-medium leading-relaxed">
              <Info className="w-4.5 h-4.5 text-indigo-500 flex-shrink-0 mt-0.5" />
              <span>
                Dit adres is gekoppeld aan de <strong>Noyes L2 Aegis Chain</strong>. VBTC-transacties verstuurd naar dit adres worden binnen 5 seconden gesettled via de aangesloten validator nodes.
              </span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
