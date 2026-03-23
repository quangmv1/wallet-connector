import { ExternalLink } from 'lucide-react';

interface ActionCardProps {
  title: string;
  buttons: {
    label: string;
    variant?: 'primary' | 'secondary';
    onClick: () => void;
  }[];
}

export default function ActionCard({ title, buttons }: ActionCardProps) {
  return (
    <div className="glass-card p-6 flex flex-col h-full hover:border-gold/20 hover:shadow-gold-glow-lg">
      <h3 className="text-xs font-bold text-gold uppercase tracking-wider mb-6">
        {title}
      </h3>
      
      <div className="flex flex-col gap-4 mt-auto">
        {buttons.map((btn, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <button
              onClick={btn.onClick}
              className={`gold-button ${
                btn.variant === 'primary' || (idx === 0 && btn.variant !== 'secondary')
                  ? 'gold-button-primary'
                  : 'gold-button-secondary'
              }`}
            >
              {btn.label}
            </button>
            <a
              href="#"
              className="text-[10px] text-gray-500 hover:text-gold transition-colors flex items-center justify-center gap-1 mt-1"
            >
              Show code example <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
