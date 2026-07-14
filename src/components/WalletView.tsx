import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ArrowDownLeft, CreditCard, History } from 'lucide-react';

export function WalletView() {
  const balances = [
    { token: 'Sovereign Bitcoin', symbol: 'SBTC', amount: '0.45', value: '28,450.00', change: '+2.4%' },
    { token: 'Sovereign Euro', symbol: 'EUR-S', amount: '1,250.00', value: '1,250.00', change: '+0.1%' },
    { token: 'Virtual Bitcoin', symbol: 'VBTC', amount: '0.012', value: '750.00', change: '-1.2%' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Total Balance Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-xl"
      >
        <div className="flex justify-between items-start mb-8">
          <div>
            <p className="text-indigo-200 text-sm font-medium mb-1">Total Balance</p>
            <h2 className="text-3xl font-bold">€30,450.00</h2>
          </div>
          <div className="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
            <CreditCard className="w-6 h-6 text-white" />
          </div>
        </div>
        
        <div className="flex gap-4">
          <button className="flex-1 bg-white/20 hover:bg-white/30 backdrop-blur-sm py-2 rounded-xl flex items-center justify-center gap-2 transition-colors">
            <ArrowUpRight className="w-4 h-4" />
            <span className="text-sm font-medium">Send</span>
          </button>
          <button className="flex-1 bg-white text-indigo-600 hover:bg-indigo-50 py-2 rounded-xl flex items-center justify-center gap-2 transition-colors font-medium">
            <ArrowDownLeft className="w-4 h-4" />
            <span className="text-sm">Receive</span>
          </button>
        </div>
      </motion.div>

      {/* Assets List */}
      <div>
        <h3 className="text-lg font-bold text-slate-900 mb-4">Assets</h3>
        <div className="space-y-3">
          {balances.map((asset, index) => (
            <motion.div 
              key={asset.symbol}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white border border-slate-100 p-4 rounded-xl flex justify-between items-center shadow-sm hover:shadow-md transition-shadow cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${
                  asset.symbol === 'SBTC' ? 'bg-orange-100 text-orange-600' :
                  asset.symbol === 'EUR-S' ? 'bg-blue-100 text-blue-600' :
                  'bg-purple-100 text-purple-600'
                }`}>
                  {asset.symbol}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{asset.token}</h4>
                  <p className="text-xs text-slate-500">{asset.amount} {asset.symbol}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">€{asset.value}</p>
                <p className={`text-xs font-medium ${asset.change.startsWith('+') ? 'text-emerald-500' : 'text-red-500'}`}>
                  {asset.change}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-bold text-slate-900">Recent Activity</h3>
          <button className="text-indigo-600 text-sm font-medium hover:underline">See All</button>
        </div>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-slate-100 rounded-full flex items-center justify-center">
                <History className="w-4 h-4 text-slate-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-slate-900">Received SBTC</p>
                <p className="text-xs text-slate-500">Today, 10:23 AM</p>
              </div>
            </div>
            <span className="text-emerald-600 text-sm font-medium">+0.05 SBTC</span>
          </div>
        </div>
      </div>
    </div>
  );
}
