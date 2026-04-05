import { useState } from 'react';
import Header from '@/components/Header';
import SeatPicker from './components/SeatPicker';
import SeatsIo from './components/SeatsIo';
import { Button } from '@/components/ui/button';
import { Layout, ExternalLink, Ticket, Trash2 } from 'lucide-react';

type TabType = 'picker' | 'seatsio';

export default function SeatsPage() {
  const [activeTab, setActiveTab] = useState<TabType>('picker');
  const [seatsioSelected, setSeatsioSelected] = useState<any[]>([]);

  const handleSeatsioSelect = (object: any) => {
    setSeatsioSelected((prev) => [...prev, object]);
  };

  const handleSeatsioDeselect = (object: any) => {
    setSeatsioSelected((prev) => prev.filter((s) => s.label !== object.label));
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden bg-background text-white pb-32 mt-12">
      {/* Premium Background Effects */}
      <div className="bg-glow" />
      <div
        className="abstract-shape w-[600px] h-[600px] bg-gold rounded-full -top-20 -left-20 animate-pulse-slow opacity-[0.08]"
        style={{ animationDelay: '0s' }}
      />

      <div className="relative z-10">
        <Header />

        <main className="container mx-auto px-6 py-12">

          {/* Tab Switcher */}
          <div className="flex justify-center mb-16">
            <div className="bg-white/5 p-1.5 rounded-3xl border border-white/10 backdrop-blur-xl flex gap-1">
              <Button
                variant={activeTab === 'picker' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('picker')}
              >
                <Layout size={14} />
                Seats Picker
              </Button>
              <Button
                variant={activeTab === 'seatsio' ? 'default' : 'ghost'}
                onClick={() => setActiveTab('seatsio')}
              >
                <ExternalLink size={14} />
                Seats Io
              </Button>
            </div>
          </div>

          <div className="flex flex-col items-center">


            {/* Content Area - Encapsulated Components */}
            <div className="w-full transition-all duration-700 ease-in-out">
              {activeTab === 'picker' ? (
                <SeatPicker />
              ) : (
                <>
                  <SeatsIo 
                    onObjectSelected={handleSeatsioSelect} 
                    onObjectDeselected={handleSeatsioDeselect} 
                  />
                  {/* Floating Selection Summary for SeatsIo */}
                  {seatsioSelected.length > 0 && (
                    <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-xl z-50 animate-in slide-in-from-bottom-10 fade-in duration-500">
                      <div className="bg-surface/90 border border-white/20 backdrop-blur-3xl rounded-[32px] p-6 shadow-2xl flex items-center justify-between gap-6 border-gold/20">
                        <div className="flex items-center gap-6">
                          <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold border border-gold/20">
                            <Ticket size={24} />
                          </div>
                          <div>
                            <h4 className="text-[10px] font-black text-white/40 uppercase tracking-[2px] mb-1">{seatsioSelected.length} Seats Selected</h4>
                            <div className="flex gap-1.5 flex-wrap">
                              {seatsioSelected.slice(0, 3).map(s => (
                                <span key={s.label} className="px-2 py-0.5 bg-white/5 rounded-lg text-[10px] font-bold text-white/70 border border-white/10 text-center">{s.label}</span>
                              ))}
                              {seatsioSelected.length > 3 && <span className="text-[10px] font-bold text-white/30 self-center">+{seatsioSelected.length - 3} more</span>}
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-6">
                          <div className="text-right">
                            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[2px]">Subtotal</p>
                            <p className="text-3xl font-black text-gold">${seatsioSelected.length * 30}</p>
                          </div>
                          <div className="h-10 w-px bg-white/10" />
                          <Button 
                            variant="ghost"
                            size="icon"
                            onClick={() => setSeatsioSelected([])}
                            className="p-3 text-white/30 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={20} />
                          </Button>
                          <button className="bg-gold text-black px-8 py-3 rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-gold/20">
                            Book Now
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </main>
      </div>

      <footer className="mt-20 py-10 border-t border-white/5 text-center text-[10px] text-gray-600 uppercase tracking-[4px]">
        Web3 Interface • 2026 • Premium Experience
      </footer>
    </div>
  );
}
