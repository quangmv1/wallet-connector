import { ExternalLink } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ActionCardProps {
  title: string;
  buttons: {
    label: string;
    variant?: 'primary' | 'secondary';
    onClick: () => void;
  }[];
  children?: React.ReactNode;
}

export default function ActionCard({ title, buttons, children }: ActionCardProps) {
  return (
    <Card className="bg-surface/80 backdrop-blur-md border-white/5 hover:border-primary/20 hover:shadow-brand-glow-lg transition-all duration-300 flex flex-col h-full">
      <CardHeader className="pb-4">
        <CardTitle className="text-xs font-bold text-primary uppercase tracking-wider">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-col gap-6 mt-auto">
        {children && <div className="mb-2">{children}</div>}
        {buttons.map((btn, idx) => (
          <div key={idx} className="flex flex-col gap-2">
            <Button
              onClick={btn.onClick}
              variant={btn.variant === 'secondary' ? 'outline' : 'default'}
            >
              {btn.label}
            </Button>
            <a
              href="#"
              className="text-[10px] text-muted-foreground hover:text-primary transition-colors flex items-center justify-center gap-1 mt-1"
            >
              Show code example <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

