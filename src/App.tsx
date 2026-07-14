import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { OffRamp } from './pages/OffRamp';
import { DubaiServices } from './pages/DubaiServices';
import { SwapView } from './components/SwapView';
import { SettingsView } from './components/SettingsView';
import { DeployerView } from './components/DeployerView';
import { NoyesNetwork } from './pages/NoyesNetwork';
import { SovereignReserves } from './pages/SovereignReserves';
import { WalletConnectView } from './pages/WalletConnectView';
import { WalletProvider } from './context/WalletContext';

export default function App() {
  return (
    <WalletProvider>
      <MainAppContent />
    </WalletProvider>
  );
}

function MainAppContent() {
  const [activeTab, setActiveTab] = useState('wallet');

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      {activeTab === 'wallet' && <Dashboard onNavigate={setActiveTab} />}
      {activeTab === 'noyes' && <NoyesNetwork />}
      {activeTab === 'offramp' && <OffRamp />}
      {activeTab === 'deploy' && <DeployerView />}
      {activeTab === 'dubai' && <DubaiServices />}
      {activeTab === 'swap' && <SwapView />}
      {activeTab === 'reserves' && <SovereignReserves />}
      {activeTab === 'walletconnect' && <WalletConnectView />}
      {activeTab === 'settings' && <SettingsView />}
    </Layout>
  );
}
