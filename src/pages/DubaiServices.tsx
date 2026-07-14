import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Anchor, Container, Plane, Ship, Package, ShieldCheck, Check, AlertCircle, Sparkles } from 'lucide-react';
import { useWallet } from '../context/WalletContext';

export function DubaiServices() {
  const { balances, bookService } = useWallet();
  const [bookingStatus, setBookingStatus] = useState<'idle' | 'booking' | 'success' | 'error'>('idle');
  const [selectedService, setSelectedService] = useState<{ name: string; price: number } | null>(null);

  const handleBook = (name: string, price: number) => {
    setSelectedService({ name, price });
    setBookingStatus('booking');
  };

  const confirmBooking = () => {
    if (!selectedService) return;
    
    if (balances['EUR-S'] < selectedService.price) {
      setBookingStatus('error');
      return;
    }

    const success = bookService(selectedService.name, selectedService.price);
    if (success) {
      setBookingStatus('success');
    } else {
      setBookingStatus('error');
    }
  };

  return (
    <div className="p-6 pb-24">
      <div className="mb-6 flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Dubai Operations</h1>
          <p className="text-slate-500 text-sm">Exclusieve luxury diensten & bulk logistiek.</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 p-2.5 rounded-xl text-center">
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Mijn EUR-S</p>
          <p className="text-xs font-black text-indigo-700">€{balances['EUR-S'].toLocaleString('nl-NL', { minimumFractionDigits: 2 })}</p>
        </div>
      </div>

      <div className="grid gap-6">
        {/* Yacht Charter Section */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
        >
          <div className="h-32 bg-blue-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-900/50 to-blue-500/50" />
            <Ship className="absolute bottom-4 right-4 text-white/20 w-24 h-24 transform rotate-12" />
            <div className="absolute bottom-4 left-4 text-white">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <Anchor className="w-5 h-5" /> Yacht Charter
              </h2>
              <p className="text-xs text-blue-100">Exclusieve Marine Transporten in Dubai Marina</p>
            </div>
          </div>
          <div className="p-4 space-y-3">
            <ServiceOption 
              title="Day Charter (Azimut 50)" 
              price="5.000 EUR-S" 
              desc="8 uur privé yacht, inclusief professionele crew"
              onClick={() => handleBook("Yacht Azimut 50 Day Charter", 5000)}
            />
            <ServiceOption 
              title="Exclusive Weekend Voyage" 
              price="12.000 EUR-S" 
              desc="Abu Dhabi & Sir Bani Yas Cruise"
              onClick={() => handleBook("Weekend Cruise Abu Dhabi", 12000)}
            />
          </div>
        </motion.div>

        {/* Liftuning / Bulk Logistics */}
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100"
        >
          <div className="h-32 bg-orange-600 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-900/50 to-orange-500/50" />
            <Package className="absolute bottom-4 right-4 text-white/20 w-24 h-24" />
            <div className="absolute bottom-4 left-4 text-white">
              <h2 className="font-bold text-lg flex items-center gap-2">
                <Package className="w-5 h-5" /> Liftuning Logistics
              </h2>
              <p className="text-xs text-orange-100">Wereldwijde bulk logistiek en vrachtsettlement</p>
            </div>
          </div>
          <div className="p-4 space-y-3 font-semibold">
            <div className="flex gap-2 mb-2">
              <span className="bg-orange-50 text-orange-700 text-[10px] font-bold px-2 py-0.5 rounded-md">Luchtvracht</span>
              <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-2 py-0.5 rounded-md">Zeevracht</span>
            </div>
            <ServiceOption 
              title="Container (20ft) Transport" 
              price="1.500 EUR-S" 
              desc="Port to Port bulk shipping van Dubai naar Rotterdam"
              onClick={() => handleBook("Container 20ft Cargo", 1500)}
            />
            <ServiceOption 
              title="Secure armored transport" 
              price="3.500 EUR-S" 
              desc="Volledig bewaakt VIP transport met beveiliging"
              onClick={() => handleBook("Secure Armored Transport", 3500)}
            />
          </div>
        </motion.div>
      </div>

      {/* Booking Dialog Modal */}
      <AnimatePresence>
        {bookingStatus !== 'idle' && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-50 flex items-end justify-center">
            <motion.div 
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="bg-white w-full max-w-md rounded-t-3xl p-6 shadow-2xl relative"
            >
              {bookingStatus === 'booking' && selectedService && (
                <div className="space-y-4 font-semibold">
                  <div className="text-center pb-3 border-b border-slate-100">
                    <Sparkles className="w-8 h-8 text-indigo-600 mx-auto mb-2 animate-bounce" />
                    <h3 className="text-md font-extrabold text-slate-900 uppercase">Boeking Bevestigen</h3>
                    <p className="text-xs text-slate-400 mt-0.5">Sovereign VIP Services Dubai</p>
                  </div>
                  
                  <div className="bg-slate-50 border border-slate-100 rounded-xl p-4 space-y-3">
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Geselecteerde dienst</span>
                      <span className="text-slate-800 font-bold">{selectedService.name}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-slate-400">Kosten</span>
                      <span className="text-indigo-600 font-extrabold">{selectedService.price.toLocaleString('nl-NL')} EUR-S</span>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => setBookingStatus('idle')}
                      className="flex-1 border border-slate-100 text-slate-700 py-3 rounded-xl text-xs font-bold hover:bg-slate-50 transition-all"
                    >
                      Annuleren
                    </button>
                    <button
                      onClick={confirmBooking}
                      className="flex-1 bg-indigo-600 text-white py-3 rounded-xl text-xs font-bold hover:bg-indigo-700 transition-all"
                    >
                      Betaal met EUR-S
                    </button>
                  </div>
                </div>
              )}

              {bookingStatus === 'success' && selectedService && (
                <div className="text-center py-6 space-y-4 font-semibold">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                    <Check className="w-7 h-7 stroke-[3.5px]" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">Boeking Succesvol!</h4>
                    <p className="text-xs text-slate-400 mt-1">Uw betaling van {selectedService.price.toLocaleString('nl-NL')} EUR-S is verwerkt.</p>
                  </div>
                  <button
                    onClick={() => setBookingStatus('idle')}
                    className="w-full bg-slate-950 text-white py-3.5 rounded-xl text-xs"
                  >
                    Sluiten
                  </button>
                </div>
              )}

              {bookingStatus === 'error' && (
                <div className="text-center py-6 space-y-4 font-semibold">
                  <div className="w-14 h-14 bg-rose-100 text-rose-600 rounded-full flex items-center justify-center mx-auto mb-2 shadow-inner">
                    <AlertCircle className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="text-lg font-extrabold text-slate-900">Saldo ontoereikend</h4>
                    <p className="text-xs text-slate-400 mt-1">U heeft onvoldoende EUR-S om deze premium dienst te boeken.</p>
                  </div>
                  <button
                    onClick={() => setBookingStatus('idle')}
                    className="w-full bg-slate-950 text-white py-3.5 rounded-xl text-xs"
                  >
                    Probeer opnieuw
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

interface ServiceOptionProps {
  title: string;
  price: string;
  desc: string;
  onClick: () => void;
}

function ServiceOption({ title, price, desc, onClick }: ServiceOptionProps) {
  return (
    <div 
      onClick={onClick}
      className="p-4 bg-slate-50 hover:bg-indigo-50/50 border border-slate-100 hover:border-indigo-100 rounded-xl transition-all cursor-pointer flex justify-between items-start"
    >
      <div className="space-y-1">
        <h3 className="font-extrabold text-slate-900 text-xs">{title}</h3>
        <p className="text-[11px] text-slate-400 leading-normal font-medium">{desc}</p>
      </div>
      <span className="text-[10px] font-black text-indigo-700 bg-indigo-50 border border-indigo-100/35 px-2.5 py-1 rounded-lg flex-shrink-0">
        {price}
      </span>
    </div>
  );
}
