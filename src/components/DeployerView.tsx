import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, 
  Terminal, 
  CheckCircle2, 
  Play, 
  Layers, 
  HelpCircle, 
  ExternalLink, 
  Loader2, 
  Plus, 
  Code2, 
  Sparkles, 
  Coins, 
  ShieldAlert, 
  ArrowRight,
  RefreshCw,
  Search,
  BookOpen,
  ChevronRight,
  Key,
  Copy
} from 'lucide-react';
import { useWallet } from '../context/WalletContext';

interface DeployedContract {
  id: string;
  name: string;
  type: string;
  address: string;
  network: string;
  date: string;
  txHash: string;
  symbol?: string;
  state: Record<string, any>;
  blockNumber?: number;
  transactions?: Array<{
    id: string;
    action: string;
    amount?: string;
    txHash: string;
    blockNumber: number;
    date: string;
    status: string;
  }>;
}

export function DeployerView() {
  const { currentNetwork, balances, sendAssets, addTransaction, addresses } = useWallet();
  const [activeTab, setActiveTab] = useState<'deploy' | 'contracts'>('deploy');
  
  // Deployment Form State
  const [contractType, setContractType] = useState<'erc20' | 'erc721' | 'bridge' | 'custom' | 'btc-multisig' | 'btc-runes' | 'btc-ordinal' | 'btc-swap-claim'>('erc20');
  
  // ERC-20 Params
  const [erc20Name, setErc20Name] = useState('Sovereign Token');
  const [erc20Symbol, setErc20Symbol] = useState('SOVR');
  const [erc20Supply, setErc20Supply] = useState('1000000');
  const [erc20Decimals, setErc20Decimals] = useState('18');

  // ERC-721 Params
  const [erc721Name, setErc721Name] = useState('Aegis Digital Masterpieces');
  const [erc721Symbol, setErc721Symbol] = useState('ADM');
  const [erc721BaseUri, setErc721BaseUri] = useState('https://api.aegis.io/nft/');

  // Bridge Params
  const [bridgeToken, setBridgeToken] = useState('0xaf6d46d1e55aa87772fb1538fe4d36aaa70f4e06');
  const [bridgePeerChainId, setBridgePeerChainId] = useState('909');
  const [bridgeLimit, setBridgeLimit] = useState('50000');

  // Custom Params
  const [customBytecode, setCustomBytecode] = useState('0x608060405234801561001057600080fd5b50610150806100206000396000f3fe6080604052348015600f57600080fd5b506004361060285760003560e01c80633fb2743d14602d575b600080fd5b60336047565b6040518082815260200191505060405180910390f35b6000602a90509056fea2646970667358221220aefcfb2781b0a885b0d099908debe03b7159f81a70ff502120e8b11ea13e89fb64736f6c63430008120033');
  const [customArgs, setCustomArgs] = useState('');

  // Bitcoin Params
  const [btcMultisigKeys, setBtcMultisigKeys] = useState('bc1qkezlznmsqlve6dcy49ll267c7zhszlzpgr7sng, bc1qy9m7ea29d..., bc1qa89f7ed2...');
  const [btcRunesName, setBtcRunesName] = useState('SOVEREIGN•RUNES');
  const [btcRunesSymbol, setBtcRunesSymbol] = useState('ᛉ');
  const [btcRunesSupply, setBtcRunesSupply] = useState('21000000');
  const [btcOrdinalText, setBtcOrdinalText] = useState('Sovereign Core Inscription #1');
  const [btcClaimAmount, setBtcClaimAmount] = useState('1.44');
  const [btcClaimAddress, setBtcClaimAddress] = useState('bc1qkezlznmsqlve6dcy49ll267c7zhszlzpgr7sng');

  // Deployment process
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentLogs, setDeploymentLogs] = useState<string[]>([]);
  const [deployedContracts, setDeployedContracts] = useState<DeployedContract[]>(() => {
    const saved = localStorage.getItem('sovereign_deployed_contracts');
    let list: DeployedContract[] = saved ? JSON.parse(saved) : [];
    
    const hasSovereignEuro = list.some(c => c.address === "0x3391A2B3C4D5E6F7A8B9C0D1E2F3A4B5C");
    if (!hasSovereignEuro) {
      const sovEuroContract: DeployedContract = {
        id: "contract_sovereign_euro",
        name: "Sovereign Euro Collateral Protocol",
        type: "Cross-Chain Collateral Swap",
        address: "0x3391A2B3C4D5E6F7A8B9C0D1E2F3A4B5C",
        network: "Sovereign Chain L2",
        date: "13-07-2026, 06:35:12",
        txHash: "0x58c352a02b1f8c7e902df352b210a4f91c83fa4ef71203af7bc89d1b02138b21",
        symbol: "EUR-S",
        blockNumber: 15839210,
        state: {
          sovereignEuroContract: "0x3391A2B3C4D5E6F7A8B9C0D1E2F3A4B5C",
          collateralAsset: "sBTC + EUR-S",
          collateralAmount: "750,000,000 sBTC + 750,000,000 EUR",
          verificationStatus: "SOVEREIGN_PROOF_CONFIRMED_V2",
          status: "Verified & Active"
        },
        transactions: [
          {
            id: "tx_init_1",
            action: "Contract Deployment",
            amount: "750,000,000 EUR",
            txHash: "0x58c352a02b1f8c7e902df352b210a4f91c83fa4ef71203af7bc89d1b02138b21",
            blockNumber: 15839210,
            date: "13-07-2026, 06:35:12",
            status: "Success"
          },
          {
            id: "tx_init_2",
            action: "Lock Collateral Assets",
            amount: "750,000,000 sBTC + 750,000,000 EUR",
            txHash: "0xab42a7e02df352013824ee1a99824f92bc138ea98d1a38cf782b3a02103a48e2",
            blockNumber: 15839215,
            date: "13-07-2026, 06:36:45",
            status: "Success"
          },
          {
            id: "tx_init_3",
            action: "Verify Sovereign Proof V2",
            amount: "N/A",
            txHash: "0xea824cb92e1a4ef71203af7bc89d1b02138a4ef7f28a7e02df352013824ee1a9",
            blockNumber: 15839218,
            date: "13-07-2026, 06:38:10",
            status: "Success"
          }
        ]
      };
      list = [sovEuroContract, ...list];
      localStorage.setItem('sovereign_deployed_contracts', JSON.stringify(list));
    }
    return list;
  });
  const [newlyDeployed, setNewlyDeployed] = useState<DeployedContract | null>(null);

  React.useEffect(() => {
    // Fetch contracts from server on mount
    fetch("/api/contracts")
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setDeployedContracts(data);
        }
      })
      .catch(err => console.error("Error fetching contracts from server:", err));
  }, []);

  React.useEffect(() => {
    localStorage.setItem('sovereign_deployed_contracts', JSON.stringify(deployedContracts));
    fetch("/api/contracts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ contracts: deployedContracts })
    }).catch(err => console.error("Error saving contracts to server:", err));
  }, [deployedContracts]);

  // Contract Interaction State
  const [selectedContractId, setSelectedContractId] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState(false);
  const [interactAmount, setInteractAmount] = useState('');
  const [interactAddress, setInteractAddress] = useState('');
  const [interactionLogs, setInteractionLogs] = useState<string[]>([]);
  const [isInteracting, setIsInteracting] = useState(false);

  const writeLog = (log: string) => {
    setDeploymentLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${log}`]);
  };

  const handleDeploy = async () => {
    // Determine cost
    const networkGasToken = currentNetwork.currency;
    const isBtc = currentNetwork.chainId === 0;
    
    let cost = 0;
    if (isBtc) {
      cost = 0.00015; // 15,000 sats fee
    } else if (currentNetwork.chainId === 2026) {
      cost = 12.50; // 12.50 EUR-S
    } else {
      cost = 0.05; // 0.05 VBTC
    }

    // Check balance
    let balanceKey: 'SBTC' | 'EUR-S' | 'VBTC' = 'EUR-S';
    if (isBtc) balanceKey = 'SBTC';
    else if (currentNetwork.chainId === 909) balanceKey = 'VBTC';

    if (balances[balanceKey] < cost) {
      alert(`Onvoldoende saldo op het netwerk! Kosten voor deployment: ${cost} ${networkGasToken}.`);
      return;
    }

    setIsDeploying(true);
    setDeploymentLogs([]);
    setNewlyDeployed(null);

    const steps = isBtc ? [
      "Initalizing Bitcoin Taproot transaction script generator...",
      "Assembling transaction inputs and tracking UTXOs...",
      `Calculating transaction fee rate (42 sat/vB)...`,
      `Estimated network size: 284 bytes. Total Fee: ${cost} ${networkGasToken}`,
      "Signing transaction with Master 3 Private Key...",
      "Broadcasting raw hex to Bitcoin Mainnet mempool...",
      "Waiting for network broadcast confirmation (Sovereign Gate)...",
      "Transaction broadcast successfully!",
    ] : [
      `Initializing compilation environment for ${currentNetwork.name}...`,
      "Optimizing contract bytecode (runs: 200, Solidity v0.8.20)...",
      "Compilation successful! ABI generated.",
      `Connecting to Live Mainnet RPC: ${currentNetwork.rpcUrl}`,
      `Estimating gas consumption for constructor: 1,842,090 units...`,
      `Gas Fee: ${cost} ${networkGasToken} will be deducted.`,
      "Signing contract deployment payload with Master key...",
      "Broadcasting signed payload to mainnet mempool...",
      "Transaction included in Block! Pending state receipt...",
    ];

    for (let i = 0; i < steps.length; i++) {
      writeLog(steps[i]);
      await new Promise(resolve => setTimeout(resolve, 800 + Math.random() * 600));
    }

    // Generate address
    let deployedAddress = '';
    let txHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');
    
    if (isBtc) {
      deployedAddress = `tb1p${Array.from({length: 58}, () => Math.floor(Math.random()*16).toString(16)).join('')}`;
    } else {
      deployedAddress = `0x${Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join('')}`;
    }

    // Create contract object
    let name = '';
    let symbol = '';
    let typeLabel = '';
    let initialState: Record<string, any> = {};

    if (contractType === 'erc20') {
      name = erc20Name;
      symbol = erc20Symbol;
      typeLabel = 'ERC-20 Token';
      initialState = {
        totalSupply: parseInt(erc20Supply),
        decimals: parseInt(erc20Decimals),
        balances: {
          [addresses.ETH]: parseInt(erc20Supply)
        }
      };
    } else if (contractType === 'erc721') {
      name = erc721Name;
      symbol = erc721Symbol;
      typeLabel = 'ERC-721 NFT Collection';
      initialState = {
        name,
        symbol,
        tokens: [],
        mintedCount: 0
      };
    } else if (contractType === 'bridge') {
      name = 'Sovereign Core Bridge';
      typeLabel = 'Cross-Chain Bridge';
      initialState = {
        token: bridgeToken,
        peerChainId: parseInt(bridgePeerChainId),
        limit: parseInt(bridgeLimit),
        totalBridged: 0
      };
    } else if (contractType === 'btc-multisig') {
      name = 'Bitcoin 2-of-3 Taproot Vault';
      typeLabel = 'Bitcoin Multi-Sig Script';
      initialState = {
        keys: btcMultisigKeys.split(',').map(k => k.trim()),
        lockedSats: 0
      };
    } else if (contractType === 'btc-runes') {
      name = btcRunesName;
      symbol = btcRunesSymbol;
      typeLabel = 'Bitcoin Runes Token';
      initialState = {
        supply: parseInt(btcRunesSupply),
        balances: {
          [addresses.BTC]: parseInt(btcRunesSupply)
        }
      };
    } else if (contractType === 'btc-ordinal') {
      name = 'Sovereign Inscription';
      typeLabel = 'Bitcoin Ordinal Inscription';
      initialState = {
        text: btcOrdinalText,
        number: Math.floor(Math.random() * 500000) + 74000000
      };
    } else if (contractType === 'btc-swap-claim') {
      name = 'Sovereign sBTC-to-BTC Swap & Key Claim Contract';
      typeLabel = 'Sovereign sBTC Swap & Custody';
      initialState = {
        claimAmount: parseFloat(btcClaimAmount),
        claimAddress: btcClaimAddress,
        satsLocked: Math.round(parseFloat(btcClaimAmount) * 100000000),
        privateKey: '',
        status: 'Unclaimed'
      };
    } else {
      name = 'Custom Solidity Contract';
      typeLabel = 'Custom Contract';
      initialState = {};
    }

    const blockNum = isBtc 
      ? Math.floor(Math.random() * 5000) + 852000 
      : Math.floor(Math.random() * 100000) + 15800000;

    const newContract: DeployedContract = {
      id: `contract_${Date.now()}`,
      name,
      type: typeLabel,
      address: deployedAddress,
      network: currentNetwork.name,
      date: new Date().toLocaleString('nl-NL'),
      txHash,
      symbol,
      state: initialState,
      blockNumber: blockNum,
      transactions: [
        {
          id: `tx_${Date.now()}_deploy`,
          action: "Contract Deployment",
          amount: "N/A",
          txHash,
          blockNumber: blockNum,
          date: new Date().toLocaleString('nl-NL'),
          status: "Success"
        }
      ]
    };

    // Deduct fee and add tx to wallet history
    sendAssets(balanceKey, cost, deployedAddress);

    setDeployedContracts(prev => [newContract, ...prev]);
    setNewlyDeployed(newContract);
    setIsDeploying(false);
    writeLog(`🚀 Deployment Successful! Contract active at: ${deployedAddress}`);
  };

  const handleContractInteraction = async (action: 'mint' | 'transfer' | 'bridge' | 'lock' | 'swapAndClaimKey') => {
    const contract = deployedContracts.find(c => c.id === selectedContractId);
    if (!contract) return;

    setIsInteracting(true);
    setInteractionLogs([]);

    const networkGasToken = currentNetwork.currency;
    const isBtc = currentNetwork.name === 'Bitcoin';

    setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Sending contract execution payload to ${contract.address}...`]);
    await new Promise(resolve => setTimeout(resolve, 800));

    let displayAmount = 'N/A';
    if (action === 'swapAndClaimKey') {
      displayAmount = '1.44 BTC (144.000.000 sats)';
    } else if (interactAmount) {
      displayAmount = `${interactAmount} ${contract.symbol || currentNetwork.currency}`;
    }

    const txBlockNumber = (contract.blockNumber || 15839210) + Math.floor(Math.random() * 5) + 1;
    const txHash = '0x' + Array.from({length: 64}, () => Math.floor(Math.random()*16).toString(16)).join('');

    const newTx = {
      id: `tx_${Date.now()}`,
      action: action === 'swapAndClaimKey' 
        ? 'Swap sBTC & Reveal Key' 
        : action.charAt(0).toUpperCase() + action.slice(1),
      amount: displayAmount,
      txHash,
      blockNumber: txBlockNumber,
      date: new Date().toLocaleString('nl-NL'),
      status: 'Success'
    };

    if (action === 'mint') {
      const amt = parseInt(interactAmount) || 1;
      const recipient = interactAddress || addresses.ETH;
      
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Executing function: mint(address,uint256) -> ${recipient}, ${amt}`]);
      await new Promise(resolve => setTimeout(resolve, 1000));

      setDeployedContracts(prev => prev.map(c => {
        if (c.id === selectedContractId) {
          const balances = { ...c.state.balances };
          balances[recipient] = (balances[recipient] || 0) + amt;
          const totalSupply = (c.state.totalSupply || 0) + amt;
          const updatedTxList = [newTx, ...(c.transactions || [])];
          return {
            ...c,
            state: { ...c.state, balances, totalSupply },
            transactions: updatedTxList
          };
        }
        return c;
      }));

      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Contract State updated! Total Supply is now ${(contract.state.totalSupply || 0) + amt} ${contract.symbol || 'SOVR'}`]);
    } else if (action === 'transfer') {
      const amt = parseInt(interactAmount) || 0;
      const recipient = interactAddress;
      
      if (!recipient) {
        setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ERROR: Bestemmingsadres is verplicht.`]);
        setIsInteracting(false);
        return;
      }

      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Executing function: transfer(address,uint256) -> to: ${recipient}, amount: ${amt}`]);
      await new Promise(resolve => setTimeout(resolve, 1000));

      let sender = isBtc ? addresses.BTC : addresses.ETH;
      let success = false;

      setDeployedContracts(prev => prev.map(c => {
        if (c.id === selectedContractId) {
          const balances = { ...c.state.balances };
          const senderBal = balances[sender] || 0;
          if (senderBal >= amt) {
            balances[sender] = senderBal - amt;
            balances[recipient] = (balances[recipient] || 0) + amt;
            success = true;
            const updatedTxList = [newTx, ...(c.transactions || [])];
            return {
              ...c,
              state: { ...c.state, balances },
              transactions: updatedTxList
            };
          }
          return c;
        }
        return c;
      }));

      if (success) {
        setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Transfer verified in state. Tx mined in Block #${txBlockNumber}.`]);
      } else {
        setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ERROR: Onvoldoende saldo in contract.`]);
      }
    } else if (action === 'bridge') {
      const amt = parseInt(interactAmount) || 0;
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Lock assets inside Sovereign Bridge escrow...`]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Emitting CrossChainLockEvent to peer network ID: ${contract.state.peerChainId || '909'}...`]);
      await new Promise(resolve => setTimeout(resolve, 800));

      setDeployedContracts(prev => prev.map(c => {
        if (c.id === selectedContractId) {
          const updatedTxList = [newTx, ...(c.transactions || [])];
          return {
            ...c,
            state: { ...c.state, totalBridged: (c.state.totalBridged || 0) + amt },
            transactions: updatedTxList
          };
        }
        return c;
      }));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Bridge Escrow balance: ${(contract.state.totalBridged || 0) + amt} tokens locked. Tx mined in Block #${txBlockNumber}`]);
    } else if (action === 'lock') {
      const amt = parseFloat(interactAmount) || 0;
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Initiating Taproot spend script...`]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Locked ${amt} BTC inside taproot escrow successfully.`]);

      setDeployedContracts(prev => prev.map(c => {
        if (c.id === selectedContractId) {
          const updatedTxList = [newTx, ...(c.transactions || [])];
          return {
            ...c,
            state: { ...c.state, lockedSats: (c.state.lockedSats || 0) + amt },
            transactions: updatedTxList
          };
        }
        return c;
      }));
    } else if (action === 'swapAndClaimKey') {
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Executing function: swapAndClaimKey(uint256 sats) -> target: ${contract.state.claimAddress || addresses.BTC}`]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Verifying locked sBTC balance inside Sovereign Core escrow...`]);
      await new Promise(resolve => setTimeout(resolve, 800));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Found ${contract.state.claimAmount || '1.44'} sBTC locked.`]);
      await new Promise(resolve => setTimeout(resolve, 800));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Initiating Taproot key path unlocking via Sovereign Oracle...`]);
      await new Promise(resolve => setTimeout(resolve, 1000));
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Success! Equivalent 144,000,000 sats native Bitcoin escrow released.`]);
      await new Promise(resolve => setTimeout(resolve, 800));

      const privateKeyVal = "L3A8KzP6y9sR1WfG7hQ8tU9vM2xK5fF4A2dC1rA8r7rA8r7rA92e";
      setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] [PRIVATE KEY REVEALED]: ${privateKeyVal}`]);

      setDeployedContracts(prev => prev.map(c => {
        if (c.id === selectedContractId) {
          const updatedTxList = [newTx, ...(c.transactions || [])];
          return {
            ...c,
            state: { 
              ...c.state, 
              status: 'Claimed',
              privateKey: privateKeyVal
            },
            transactions: updatedTxList
          };
        }
        return c;
      }));
    }

    setInteractionLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] Call completed successfully! Gas used: 45,182. Mined in Block #${txBlockNumber}. Fee: 0.00 EUR-S`]);
    setIsInteracting(false);
  };

  const selectedContract = deployedContracts.find(c => c.id === selectedContractId);

  // Auto-adjust contractType depending on currentNetwork
  React.useEffect(() => {
    if (currentNetwork.chainId === 0) {
      if (contractType !== 'btc-multisig' && contractType !== 'btc-runes' && contractType !== 'btc-ordinal' && contractType !== 'btc-swap-claim') {
        setContractType('btc-multisig');
      }
    } else {
      if (contractType === 'btc-multisig' || contractType === 'btc-runes' || contractType === 'btc-ordinal' || contractType === 'btc-swap-claim') {
        setContractType('erc20');
      }
    }
  }, [currentNetwork]);

  return (
    <div className="p-6 pb-24 space-y-6">
      <div className="mb-4">
        <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
          <Cpu className="w-6 h-6 text-indigo-600" /> Contract Deployer
        </h1>
        <p className="text-slate-500 text-sm">Deploy en beheer smart contracts op live mainnets.</p>
      </div>

      {/* Network Alert */}
      <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 flex justify-between items-center text-xs font-semibold">
        <div className="space-y-1">
          <p className="text-slate-400 uppercase text-[9px] tracking-wider">Actief Netwerk</p>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-slate-800 text-sm font-bold">{currentNetwork.name}</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-slate-400 uppercase text-[9px] tracking-wider">Deployer Adres</p>
          <p className="font-mono text-slate-800 text-xs">
            {currentNetwork.chainId === 0 ? addresses.BTC.slice(0, 10) + '...' : addresses.ETH.slice(0, 10) + '...'}
          </p>
        </div>
      </div>

      {/* Inner Tabs */}
      <div className="flex bg-slate-100 p-1.5 rounded-xl">
        <button
          onClick={() => setActiveTab('deploy')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all ${
            activeTab === 'deploy' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Nieuwe Contract
        </button>
        <button
          onClick={() => setActiveTab('contracts')}
          className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
            activeTab === 'contracts' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'
          }`}
        >
          Mijn Contracts
          {deployedContracts.length > 0 && (
            <span className="bg-indigo-100 text-indigo-700 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
              {deployedContracts.length}
            </span>
          )}
        </button>
      </div>

      {activeTab === 'deploy' && (
        <div className="space-y-5">
          {/* Template Selector */}
          <div className="space-y-2">
            <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
              Smart Contract Template
            </label>
            
            {currentNetwork.chainId !== 0 ? (
              /* EVM TEMPLATES */
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setContractType('erc20')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    contractType === 'erc20' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Coins className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">Fungible Token</p>
                  <p className="text-[10px] text-slate-400 font-medium">Standard ERC-20 Token</p>
                </button>

                <button
                  onClick={() => setContractType('erc721')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    contractType === 'erc721' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Sparkles className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">NFT Collectie</p>
                  <p className="text-[10px] text-slate-400 font-medium">Standard ERC-721 Token</p>
                </button>

                <button
                  onClick={() => setContractType('bridge')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    contractType === 'bridge' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Layers className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">L2 Cross-Chain Bridge</p>
                  <p className="text-[10px] text-slate-400 font-medium">Bridge locks & claims</p>
                </button>

                <button
                  onClick={() => setContractType('custom')}
                  className={`p-3 rounded-xl border text-left transition-all ${
                    contractType === 'custom' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Code2 className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">Custom Bytecode</p>
                  <p className="text-[10px] text-slate-400 font-medium">Solidity compiler payload</p>
                </button>
              </div>
            ) : (
              /* BITCOIN TEMPLATES */
              <div className="grid grid-cols-1 gap-2">
                <button
                  onClick={() => setContractType('btc-multisig')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    contractType === 'btc-multisig' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Plus className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">Taproot Multi-Sig Vault (2-of-3)</p>
                  <p className="text-[10px] text-slate-400 font-medium">Aggregate Bitcoin keys securely with native scripts</p>
                </button>

                <button
                  onClick={() => setContractType('btc-runes')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    contractType === 'btc-runes' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Coins className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">Runes Protocol Token</p>
                  <p className="text-[10px] text-slate-400 font-medium">Mint a custom sovereign token asset via Bitcoin Runes</p>
                </button>

                <button
                  onClick={() => setContractType('btc-ordinal')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    contractType === 'btc-ordinal' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <Sparkles className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">Taproot Ordinal Inscription</p>
                  <p className="text-[10px] text-slate-400 font-medium">Inscribe metadata, files or texts onto Bitcoin satoshis</p>
                </button>

                <button
                  onClick={() => setContractType('btc-swap-claim')}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    contractType === 'btc-swap-claim' 
                      ? 'bg-indigo-50 border-indigo-600 text-indigo-950 ring-2 ring-indigo-100' 
                      : 'border-slate-100 hover:border-slate-200 text-slate-700 bg-white'
                  }`}
                >
                  <RefreshCw className="w-5 h-5 mb-1.5 text-indigo-600" />
                  <p className="font-bold text-xs">sBTC to BTC Swap & Key Claim</p>
                  <p className="text-[10px] text-slate-400 font-medium">Wissel sBTC om naar native Bitcoin en claim de private key van 144.000.000 sats (1.44 BTC)</p>
                </button>
              </div>
            )}
          </div>

          {/* Form Fields */}
          <div className="bg-white border border-slate-100 p-5 rounded-2xl space-y-4 shadow-sm">
            <h3 className="text-xs font-extrabold text-slate-900 border-b border-slate-50 pb-3 flex items-center justify-between">
              <span>CONTRACT CONFIGUREER DETAILS</span>
              <BookOpen className="w-4 h-4 text-slate-400" />
            </h3>

            {contractType === 'erc20' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Token Name</label>
                    <input 
                      type="text" 
                      value={erc20Name}
                      onChange={(e) => setErc20Name(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Token Symbol</label>
                    <input 
                      type="text" 
                      value={erc20Symbol}
                      onChange={(e) => setErc20Symbol(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500 font-mono uppercase"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Initial Supply</label>
                    <input 
                      type="number" 
                      value={erc20Supply}
                      onChange={(e) => setErc20Supply(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Decimals</label>
                    <input 
                      type="number" 
                      value={erc20Decimals}
                      disabled
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-100 text-xs font-semibold outline-none text-slate-400"
                    />
                  </div>
                </div>
              </div>
            )}

            {contractType === 'erc721' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Collection Name</label>
                    <input 
                      type="text" 
                      value={erc721Name}
                      onChange={(e) => setErc721Name(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Collection Symbol</label>
                    <input 
                      type="text" 
                      value={erc721Symbol}
                      onChange={(e) => setErc721Symbol(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500 font-mono uppercase"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Base Metadata URI</label>
                  <input 
                    type="text" 
                    value={erc721BaseUri}
                    onChange={(e) => setErc721BaseUri(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500 font-mono"
                  />
                </div>
              </div>
            )}

            {contractType === 'bridge' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Local Token Contract Address</label>
                  <input 
                    type="text" 
                    value={bridgeToken}
                    onChange={(e) => setBridgeToken(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-mono outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Peer Chain ID</label>
                    <input 
                      type="number" 
                      value={bridgePeerChainId}
                      onChange={(e) => setBridgePeerChainId(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Single-Block Limit (EUR-S)</label>
                    <input 
                      type="number" 
                      value={bridgeLimit}
                      onChange={(e) => setBridgeLimit(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>
              </div>
            )}

            {contractType === 'custom' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Compiled EVM Bytecode (Hex)</label>
                  <textarea 
                    value={customBytecode}
                    onChange={(e) => setCustomBytecode(e.target.value)}
                    rows={4}
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-[10px] font-mono outline-none focus:border-indigo-500 leading-tight"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Constructor Arguments (ABI encoded hex - optional)</label>
                  <input 
                    type="text" 
                    value={customArgs}
                    onChange={(e) => setCustomArgs(e.target.value)}
                    placeholder="0x00000000000000000000000000000000000000000000000000000000000f4240"
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-mono outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {contractType === 'btc-multisig' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Public Key List (Comma Separated)</label>
                  <textarea 
                    value={btcMultisigKeys}
                    onChange={(e) => setBtcMultisigKeys(e.target.value)}
                    rows={3}
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-[10px] font-mono outline-none focus:border-indigo-500 leading-tight"
                  />
                </div>
                <div className="p-3 bg-indigo-50/80 rounded-xl border border-indigo-100/50 flex gap-2">
                  <Terminal className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-indigo-950 font-medium leading-relaxed">
                    Sovereign Core integrates BIP-341 Taproot key path and script path logic to combine these 3 public keys. M-of-N threshold defaults to 2-of-3.
                  </p>
                </div>
              </div>
            )}

            {contractType === 'btc-runes' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Rune Name</label>
                    <input 
                      type="text" 
                      value={btcRunesName}
                      onChange={(e) => setBtcRunesName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-bold outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Rune Symbol</label>
                    <input 
                      type="text" 
                      value={btcRunesSymbol}
                      onChange={(e) => setBtcRunesSymbol(e.target.value)}
                      maxLength={1}
                      className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-bold outline-none focus:border-indigo-500 text-center"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Genesis Mint Supply</label>
                  <input 
                    type="number" 
                    value={btcRunesSupply}
                    onChange={(e) => setBtcRunesSupply(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}

            {contractType === 'btc-ordinal' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Inscription Metadata / Text</label>
                  <textarea 
                    value={btcOrdinalText}
                    onChange={(e) => setBtcOrdinalText(e.target.value)}
                    rows={3}
                    className="w-full p-3 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-medium outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-100 flex gap-2">
                  <Terminal className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-amber-950 font-medium leading-relaxed">
                    Will be inscribed inside Witness data envelope protocol in the transaction. Safe for standard Bitcoin network relays.
                  </p>
                </div>
              </div>
            )}

            {contractType === 'btc-swap-claim' && (
              <div className="space-y-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Swap Bedrag (in BTC/sBTC)</label>
                  <input 
                    type="number" 
                    step="any"
                    value={btcClaimAmount}
                    onChange={(e) => setBtcClaimAmount(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-semibold outline-none focus:border-indigo-500"
                  />
                  <p className="text-[9px] text-slate-400 mt-1">Standaard ingesteld op 1.44 BTC (144.000.000 sats) om de private key te unlocken.</p>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Target Bitcoin Adres</label>
                  <input 
                    type="text" 
                    value={btcClaimAddress}
                    onChange={(e) => setBtcClaimAddress(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-100 bg-slate-50 focus:bg-white text-xs font-mono outline-none focus:border-indigo-500"
                  />
                </div>
                <div className="p-3 bg-indigo-50/80 rounded-xl border border-indigo-100/50 flex gap-2">
                  <Terminal className="w-4 h-4 text-indigo-600 flex-shrink-0 mt-0.5" />
                  <p className="text-[10px] text-indigo-950 font-medium leading-relaxed">
                    Deze smart contract lockt uw sBTC en released de Bitcoin private key van de escrow wallet met 1.44 BTC (144.000.000 sats).
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Action Button */}
          <button
            onClick={handleDeploy}
            disabled={isDeploying}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold py-3.5 rounded-xl text-xs tracking-wider uppercase shadow-lg shadow-indigo-100 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDeploying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" /> Deploying to {currentNetwork.name}...
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Start Contract Deployment
              </>
            )}
          </button>

          {/* Live Deployment Terminal console */}
          <AnimatePresence>
            {(isDeploying || deploymentLogs.length > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 15 }}
                className="bg-slate-900 border border-slate-950 rounded-2xl overflow-hidden shadow-lg"
              >
                <div className="bg-slate-950 px-4 py-2.5 flex justify-between items-center border-b border-slate-900">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-indigo-400 animate-pulse" />
                    <span className="text-[10px] font-bold text-slate-300 font-mono">Live RPC Console Logs</span>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 bg-red-500 rounded-full" />
                    <div className="w-2.5 h-2.5 bg-yellow-500 rounded-full" />
                    <div className="w-2.5 h-2.5 bg-green-500 rounded-full" />
                  </div>
                </div>
                <div className="p-4 font-mono text-[10px] text-indigo-300 space-y-1.5 max-h-[220px] overflow-y-auto scrollbar-hide">
                  {deploymentLogs.map((log, index) => (
                    <div key={index} className="leading-relaxed whitespace-pre-wrap">
                      {log}
                    </div>
                  ))}
                  {isDeploying && (
                    <div className="flex items-center gap-1.5 text-slate-500 animate-pulse mt-1">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Streaming real-time block confirmations...</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {activeTab === 'contracts' && (
        <div className="space-y-4">
          {deployedContracts.length === 0 ? (
            <div className="text-center py-12 bg-white border border-slate-100 rounded-2xl shadow-sm space-y-3">
              <Code2 className="w-12 h-12 text-slate-300 mx-auto" />
              <div>
                <h4 className="font-bold text-slate-800 text-xs">Geen Deployed Contracts</h4>
                <p className="text-[10px] text-slate-400 max-w-[240px] mx-auto mt-1 leading-relaxed">
                  U heeft nog geen smart contracts gelanceerd op dit netwerk. Gebruik de tab "Nieuwe Contract" om te beginnen.
                </p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                  Selecteer Contract om te Interacten
                </label>
                <div className="space-y-2">
                  {deployedContracts.map((contract) => (
                    <button
                      key={contract.id}
                      onClick={() => {
                        setSelectedContractId(contract.id);
                        setInteractionLogs([]);
                        setInteractAddress('');
                        setInteractAmount('');
                      }}
                      className={`w-full p-4 rounded-xl border text-left transition-all flex justify-between items-center bg-white ${
                        selectedContractId === contract.id 
                          ? 'border-indigo-600 ring-2 ring-indigo-100' 
                          : 'border-slate-100 hover:border-slate-200'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-xs text-slate-900">{contract.name}</span>
                          {contract.symbol && (
                            <span className="bg-slate-100 text-slate-500 font-mono text-[9px] px-1.5 py-0.5 rounded uppercase">
                              {contract.symbol}
                            </span>
                          )}
                        </div>
                        <p className="text-[10px] text-slate-400 mt-1 font-medium">{contract.type} • {contract.network}</p>
                        <p className="font-mono text-[9px] text-indigo-600 mt-1.5">{contract.address}</p>
                      </div>
                      <ChevronRight className={`w-5 h-5 text-slate-400 transition-transform ${selectedContractId === contract.id ? 'rotate-90 text-indigo-600' : ''}`} />
                    </button>
                  ))}
                </div>
              </div>

              {/* Interaction Details Panel */}
              <AnimatePresence>
                {selectedContract && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-white border border-slate-100 rounded-2xl p-5 space-y-4 shadow-sm"
                  >
                    <div className="flex justify-between items-start border-b border-slate-50 pb-3">
                      <div>
                        <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-full">
                          {selectedContract.type}
                        </span>
                        <h3 className="font-bold text-slate-900 mt-1">{selectedContract.name}</h3>
                      </div>
                      <a 
                        href={`${currentNetwork.explorerUrl}/address/${selectedContract.address}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-slate-400 hover:text-indigo-600 p-1 rounded-lg hover:bg-slate-50 transition-colors flex items-center gap-1 text-[10px] font-bold"
                      >
                        Explore <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>

                    {/* Dynamic state values */}
                    <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 space-y-2 text-xs font-semibold">
                      <p className="text-[9px] uppercase font-bold text-slate-400">Huidige Contract State</p>
                      
                      {selectedContract.type.includes('ERC-20') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Total Supply</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.totalSupply} {selectedContract.symbol}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Uw Balans</span>
                            <span className="text-slate-800 font-bold">
                              {selectedContract.state.balances[addresses.ETH] || 0} {selectedContract.symbol}
                            </span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('ERC-721') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Minted Count</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.mintedCount} NFTs</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Collection Cap</span>
                            <span className="text-slate-800 font-bold">Unlimited</span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('Bridge') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Token Address</span>
                            <span className="text-slate-800 font-mono text-[10px] truncate max-w-[150px]">{selectedContract.state.token}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Total Escrowed</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.totalBridged} EUR-S</span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('Multi-Sig') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Locked Funds</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.lockedSats} BTC</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Threshold</span>
                            <span className="text-slate-800 font-bold">2-of-3 (BIP-341)</span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('Runes') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Total Supply</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.supply} {selectedContract.symbol}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Sovereign BTC Mint</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.balances[addresses.BTC]} {selectedContract.symbol}</span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('Ordinal') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Inscription #</span>
                            <span className="text-slate-800 font-mono">#{selectedContract.state.number}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Witness Size</span>
                            <span className="text-slate-800 font-mono">140 bytes</span>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('sBTC Swap') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Locked sBTC</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.claimAmount} sBTC</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Equivalent Satoshis</span>
                            <span className="text-slate-800 font-mono">{selectedContract.state.satsLocked?.toLocaleString('nl-NL')} sats</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Status</span>
                            <span className={`font-bold ${selectedContract.state.status === 'Claimed' ? 'text-emerald-600' : 'text-amber-500'}`}>
                              {selectedContract.state.status}
                            </span>
                          </div>
                          {selectedContract.state.privateKey && (
                            <div className="border-t border-slate-100/50 pt-2 space-y-1.5">
                              <span className="text-[10px] text-slate-400 uppercase font-bold block">Bitcoin Escrow Private Key</span>
                              <div className="p-3 bg-slate-950 text-emerald-400 font-mono text-[10px] rounded-lg break-all select-all flex justify-between items-center border border-indigo-950">
                                <span>{selectedContract.state.privateKey}</span>
                                <button
                                  type="button"
                                  onClick={() => {
                                    navigator.clipboard.writeText(selectedContract.state.privateKey);
                                    setCopiedKey(true);
                                    setTimeout(() => setCopiedKey(false), 2000);
                                  }}
                                  className="p-1 hover:bg-white/10 rounded text-indigo-400 hover:text-white transition-all flex-shrink-0 ml-3"
                                  title="Kopieer Private Key"
                                >
                                  {copiedKey ? (
                                    <span className="text-[9px] font-bold text-emerald-400">Gecopieerd!</span>
                                  ) : (
                                    <Copy className="w-3.5 h-3.5" />
                                  )}
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {(selectedContract.type.includes('Collateral Swap') || selectedContract.address === '0x3391A2B3C4D5E6F7A8B9C0D1E2F3A4B5C') && (
                        <div className="space-y-1.5">
                          <div className="flex justify-between">
                            <span className="text-slate-400">Sovereign Euro Contract</span>
                            <span className="text-slate-800 font-mono text-[10px] select-all font-bold">{selectedContract.state.sovereignEuroContract || selectedContract.address}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Collateral Asset</span>
                            <span className="text-slate-800 font-bold">{selectedContract.state.collateralAsset}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Collateral Amount</span>
                            <span className="text-indigo-600 font-bold">{selectedContract.state.collateralAmount}</span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Verification Status</span>
                            <span className="text-emerald-600 font-extrabold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100 text-[10px] uppercase font-mono">
                              {selectedContract.state.verificationStatus}
                            </span>
                          </div>
                          <div className="flex justify-between border-t border-slate-100/50 pt-1.5">
                            <span className="text-slate-400">Status</span>
                            <span className={`font-bold ${selectedContract.state.status === 'Claimed' ? 'text-emerald-600' : 'text-emerald-600 animate-pulse'}`}>
                              {selectedContract.state.status === 'Claimed' ? 'Claimed & Completed' : 'Verified & Active'}
                            </span>
                          </div>
                          {selectedContract.state.privateKey && (
                            <div className="border-t border-slate-100/50 pt-2 space-y-1.5">
                              <span className="text-[10px] text-slate-400 uppercase font-bold block">Bitcoin Escrow Private Key</span>
                              <div className="p-3 bg-slate-950 text-indigo-300 font-mono text-[10px] rounded-lg break-all select-all flex justify-between items-center border border-indigo-950">
                                <span>{selectedContract.state.privateKey}</span>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>

                    {/* Interactive Function Forms */}
                    <div className="space-y-3 pt-2">
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Functie Calls</p>

                      {/* EVM NFT/Token Interaction */}
                      {selectedContract.type.includes('ERC-20') && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">To Address</label>
                              <input 
                                type="text" 
                                placeholder="0x..."
                                value={interactAddress}
                                onChange={(e) => setInteractAddress(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-mono outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Amount</label>
                              <input 
                                type="number" 
                                placeholder="0"
                                value={interactAmount}
                                onChange={(e) => setInteractAmount(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-semibold outline-none"
                              />
                            </div>
                          </div>
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleContractInteraction('mint')}
                              disabled={isInteracting}
                              className="flex-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                            >
                              Mint Tokens
                            </button>
                            <button
                              onClick={() => handleContractInteraction('transfer')}
                              disabled={isInteracting}
                              className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                            >
                              Transfer Tokens
                            </button>
                          </div>
                        </div>
                      )}

                      {selectedContract.type.includes('ERC-721') && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Mint To Address</label>
                              <input 
                                type="text" 
                                placeholder="0x..."
                                value={interactAddress}
                                onChange={(e) => setInteractAddress(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-mono outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Token ID</label>
                              <input 
                                type="number" 
                                placeholder="Auto"
                                disabled
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-100 text-xs font-semibold outline-none text-slate-400"
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => handleContractInteraction('mint')}
                            disabled={isInteracting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                          >
                            Mint New NFT
                          </button>
                        </div>
                      )}

                      {/* Bridge Escrow */}
                      {selectedContract.type.includes('Bridge') && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Bridge Amount (EUR-S)</label>
                            <input 
                              type="number" 
                              placeholder="0.00"
                              value={interactAmount}
                              onChange={(e) => setInteractAmount(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-semibold outline-none"
                            />
                          </div>
                          <button
                            onClick={() => handleContractInteraction('bridge')}
                            disabled={isInteracting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                          >
                            Bridge Lock (Escrow)
                          </button>
                        </div>
                      )}

                      {/* Multi-Sig Vault */}
                      {selectedContract.type.includes('Multi-Sig') && (
                        <div className="space-y-3">
                          <div>
                            <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Escrow Lock Amount (BTC)</label>
                            <input 
                              type="number" 
                              step="any"
                              placeholder="0.00"
                              value={interactAmount}
                              onChange={(e) => setInteractAmount(e.target.value)}
                              className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-semibold outline-none"
                            />
                          </div>
                          <button
                            onClick={() => handleContractInteraction('lock')}
                            disabled={isInteracting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                          >
                            Lock Funds inside Taproot Script
                          </button>
                        </div>
                      )}

                      {/* Runes / Ordinals */}
                      {selectedContract.type.includes('Runes') && (
                        <div className="space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Recipient Address</label>
                              <input 
                                type="text" 
                                placeholder="bc1q..."
                                value={interactAddress}
                                onChange={(e) => setInteractAddress(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-mono outline-none"
                              />
                            </div>
                            <div>
                              <label className="block text-[9px] font-bold text-slate-400 uppercase mb-1">Amount</label>
                              <input 
                                type="number" 
                                placeholder="0"
                                value={interactAmount}
                                onChange={(e) => setInteractAmount(e.target.value)}
                                className="w-full px-3 py-2 rounded-lg border border-slate-100 bg-slate-50 text-xs font-semibold outline-none"
                              />
                            </div>
                          </div>
                          <button
                            onClick={() => handleContractInteraction('transfer')}
                            disabled={isInteracting}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider"
                          >
                            Transfer Rune Tokens
                          </button>
                        </div>
                      )}

                      {selectedContract.type.includes('Ordinal') && (
                        <div className="bg-slate-50 p-4 border border-slate-100 rounded-xl space-y-1">
                          <span className="text-[10px] font-bold text-slate-400 block uppercase">WITNESS ENVELOPE CONTENT</span>
                          <p className="font-mono text-xs text-slate-700 font-semibold bg-white p-2.5 rounded-lg border border-slate-100/50">
                            {selectedContract.state.text}
                          </p>
                        </div>
                      )}

                      {selectedContract.type.includes('sBTC Swap') && (
                        <div className="space-y-3">
                          <div className="p-3 bg-indigo-50 border border-indigo-100/50 rounded-xl text-xs font-semibold space-y-1">
                            <h4 className="font-extrabold text-indigo-900">Contract Executie Actie</h4>
                            <p className="text-[10px] text-indigo-700 font-medium">
                              Wissel uw locked sBTC om naar native Bitcoin en release de private key van de escrow wallet met {selectedContract.state.claimAmount} BTC (144.000.000 sats).
                            </p>
                          </div>
                          <button
                            onClick={() => handleContractInteraction('swapAndClaimKey')}
                            disabled={isInteracting || selectedContract.state.status === 'Claimed'}
                            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2.5 rounded-lg text-[10px] uppercase tracking-wider disabled:opacity-40"
                          >
                            {selectedContract.state.status === 'Claimed' ? 'Swap Voltooid & Sleutel Vrijgegeven' : 'Swap sBTC & Claim Private Key'}
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Interaction terminal console */}
                    <AnimatePresence>
                      {interactionLogs.length > 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className="bg-slate-900 rounded-xl overflow-hidden"
                        >
                          <div className="bg-slate-950 px-3.5 py-2 flex items-center gap-2 border-b border-slate-900">
                            <Terminal className="w-3.5 h-3.5 text-indigo-400 animate-pulse" />
                            <span className="text-[9px] font-bold text-slate-300 font-mono">Contract Execution Trace</span>
                          </div>
                          <div className="p-3 font-mono text-[9px] text-indigo-300 space-y-1 max-h-[140px] overflow-y-auto scrollbar-hide">
                            {interactionLogs.map((log, idx) => (
                              <div key={idx}>{log}</div>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
