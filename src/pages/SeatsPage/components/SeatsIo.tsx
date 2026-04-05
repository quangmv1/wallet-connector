import { SeatsioSeatingChart } from '@seatsio/seatsio-react';

interface SeatsIoProps {
  onObjectSelected: (object: any) => void;
  onObjectDeselected: (object: any) => void;
}

export default function SeatsIo({ onObjectSelected, onObjectDeselected }: SeatsIoProps) {
  return (
    <div className="relative group max-w-4xl mx-auto w-full animate-in zoom-in-95 fade-in duration-500">
      <div className="absolute -inset-1 bg-gradient-to-r from-gold/20 to-white/5 rounded-[32px] blur opacity-25" />
      <div className="relative bg-surface/50 border border-white/10 backdrop-blur-2xl rounded-[30px] overflow-hidden p-6 min-h-[600px]">
        <div className="w-full h-[600px] rounded-2xl overflow-hidden bg-black/20">
          <SeatsioSeatingChart
            workspaceKey="publicDemoKey"
            event="smallTheatreEvent1"
            region="eu"
            onObjectSelected={onObjectSelected}
            onObjectDeselected={onObjectDeselected}
          />
        </div>
      </div>
    </div>
  );
}
