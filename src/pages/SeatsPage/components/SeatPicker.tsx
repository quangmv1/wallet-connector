import { useState, useMemo } from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Button } from '@/components/ui/button';
import {
  Trash2, Ticket, Smartphone, Layers, Plus, Minus,
  Download, ZoomIn, ZoomOut, Maximize, ChevronDown, RotateCcw, Settings2
} from 'lucide-react';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ─────────────────────────────────────────
// DATA TYPES
// ─────────────────────────────────────────

export interface SeatRowConfig {
  label: string;       // Row label, e.g. 'A', 'LA'
  sections: number[];  // Seats per block separated by aisles, e.g. [6, 13, 6]
}

export interface ZoneConfig {
  name: string;        // Zone name, e.g. 'VIP', 'Standard', 'Balcony'
  color: string;       // 'sky' | 'red' | 'amber' | 'purple' | 'green' | 'teal' | 'gold' | 'blue' | 'gray'
  rows: SeatRowConfig[];
}

export interface FloorConfig {
  name: string;        // Floor name, e.g. 'TẦNG TRỆT', 'LẦU'
  zones: ZoneConfig[];
}

export interface VenueConfig {
  stageName?: string;      // Stage label shown at top
  floors: FloorConfig[];
  reservedSeats?: string[]; // e.g. ['A-3', 'B-7'] using format `${rowLabel}-${seatNum}`
}

// ─────────────────────────────────────────
// PRESETS
// ─────────────────────────────────────────

const PRESET_SIMPLE_CONCERT: VenueConfig = {
  stageName: 'STAGE',
  floors: [{
    name: 'MAIN FLOOR',
    zones: [{
      name: 'General',
      color: 'sky',
      rows: [
        { label: 'A', sections: [8, 5] },
        { label: 'B', sections: [8, 5] },
        { label: 'C', sections: [8, 5] },
        { label: 'D', sections: [8, 5] },
        { label: 'E', sections: [8, 5] },
        { label: 'F', sections: [8, 5] },
        { label: 'G', sections: [8, 5] },
      ]
    }]
  }],
  reservedSeats: ['A-12', 'B-3', 'C-11', 'D-3', 'G-7'],
};

// Based on Map 2 - Vietnamese Theater with 2 floors
const PRESET_THEATER_TWO_FLOOR: VenueConfig = {
  stageName: 'STAGE',
  floors: [
    {
      name: 'TẦNG TRỆT',
      zones: [
        {
          // Rows A-D: Red VIP
          name: 'VIP',
          color: 'red',
          rows: [
            { label: 'A', sections: [6, 13, 6] },
            { label: 'B', sections: [6, 12, 6] },
            { label: 'C', sections: [6, 12, 6] },
            { label: 'D', sections: [6, 14, 6] },
          ]
        },
        {
          // Rows E-G: Gold/Yellow block
          name: 'Gold',
          color: 'gold',
          rows: [
            { label: 'E', sections: [6, 15, 6] },
            { label: 'F', sections: [6, 14, 6] },
            { label: 'G', sections: [6, 15, 6] },
          ]
        },
        {
          // Rows H-L: Sky blue standard
          name: 'Standard',
          color: 'sky',
          rows: [
            { label: 'H', sections: [14, 14] },
            { label: 'I', sections: [15, 15] },
            { label: 'J', sections: [15, 15] },
            { label: 'K', sections: [15, 15] },
            { label: 'L', sections: [15, 15] },
          ]
        },
        {
          // Rows M-O: Purple premium
          name: 'Premium',
          color: 'purple',
          rows: [
            { label: 'M', sections: [16, 16] },
            { label: 'N', sections: [16, 16] },
            { label: 'O', sections: [16, 16] },
          ]
        },
      ]
    },
    {
      name: 'LẦU',
      zones: [
        {
          // LA-LB: Gold big rows
          name: 'Gold',
          color: 'gold',
          rows: [
            { label: 'LA', sections: [16, 16] },
            { label: 'LB', sections: [16, 16] },
          ]
        },
        {
          // LC-LE: Sky center with 4-block structure [3, 10, 10, 3]
          // LF-LH: Sky 2-block
          name: 'Standard',
          color: 'sky',
          rows: [
            { label: 'LC', sections: [3, 10, 10, 3] },
            { label: 'LD', sections: [3, 10, 10, 3] },
            { label: 'LE', sections: [3, 10, 10, 3] },
            { label: 'LF', sections: [11, 11] },
            { label: 'LG', sections: [11, 11] },
            { label: 'LH', sections: [11, 11] },
          ]
        },
        {
          // LI-LJ: Purple premium
          name: 'Premium',
          color: 'purple',
          rows: [
            { label: 'LI', sections: [12, 12] },
            { label: 'LJ', sections: [13, 13] },
          ]
        },
      ]
    }
  ],
  reservedSeats: ['A-3', 'B-5', 'D-14', 'H-8', 'LA-10'],
};

// Based on Map 3 - Lululola multi-zone complex venue
const PRESET_MULTI_ZONE: VenueConfig = {
  stageName: 'SÂN KHẤU',
  floors: [
    {
      name: 'TẦNG TRÊN',
      zones: [
        {
          name: 'VVIP',
          color: 'purple',
          rows: [
            { label: 'A', sections: [12, 11] },
            { label: 'B', sections: [12, 11] },
            { label: 'C', sections: [12, 11] },
            { label: 'D', sections: [12, 11] },
            { label: 'E', sections: [12, 11] },
            { label: 'F', sections: [12, 11] },
            { label: 'G', sections: [12, 11] },
            { label: 'H', sections: [12, 11] },
            { label: 'I', sections: [12, 11] },
            { label: 'J', sections: [12, 11] },
          ]
        },
        {
          name: 'VIP',
          color: 'teal',
          rows: [
            { label: 'K', sections: [10, 11, 10] },
            { label: 'L', sections: [10, 11, 10] },
            { label: 'M', sections: [10, 11, 10] },
            { label: 'N', sections: [10, 11, 10] },
            { label: 'O', sections: [10, 11, 10] },
          ]
        },
      ]
    },
    {
      name: 'TẦNG DƯỚI',
      zones: [
        {
          name: 'Standard',
          color: 'green',
          rows: [
            { label: 'P',   sections: [10, 11, 11, 10] },
            { label: 'Q',   sections: [10, 11, 11, 10] },
            { label: 'R',   sections: [10, 11, 11, 10] },
            { label: 'S',   sections: [10, 11, 11, 10] },
            { label: 'T',   sections: [10, 11, 11, 10] },
            { label: 'U',   sections: [10, 11, 11, 10] },
            { label: 'W',   sections: [10, 11, 11, 10] },
            { label: 'SKY', sections: [10, 11, 11, 10] },
          ]
        },
        {
          name: 'Economy',
          color: 'gray',
          rows: [
            { label: 'X', sections: [8, 8] },
            { label: 'Y', sections: [8, 8] },
            { label: 'Z', sections: [8, 8] },
          ]
        },
      ]
    }
  ],
  reservedSeats: ['A-5', 'K-8', 'P-12'],
};

const PRESETS = [
  { label: 'Simple Concert',      value: 'SIMPLE',    config: PRESET_SIMPLE_CONCERT },
  { label: 'Theater – 2 Floors',  value: 'THEATER',   config: PRESET_THEATER_TWO_FLOOR },
  { label: 'Multi-Zone Venue',    value: 'MULTIZONE', config: PRESET_MULTI_ZONE },
];

// ─────────────────────────────────────────
// ZONE COLOR SYSTEM
// ─────────────────────────────────────────

const ZONE_COLORS: Record<string, {
  seat: string; hover: string; header: string; label: string; svgFill: string;
}> = {
  sky:    { seat: 'bg-sky-400',    hover: 'hover:bg-sky-300',    header: 'bg-sky-900/20 border-sky-600/20',    label: 'text-sky-400',    svgFill: '#38BDF8' },
  red:    { seat: 'bg-red-500',    hover: 'hover:bg-red-400',    header: 'bg-red-900/20 border-red-600/20',    label: 'text-red-400',    svgFill: '#EF4444' },
  amber:  { seat: 'bg-amber-500',  hover: 'hover:bg-amber-400',  header: 'bg-amber-900/20 border-amber-600/20', label: 'text-amber-400', svgFill: '#F59E0B' },
  purple: { seat: 'bg-purple-500', hover: 'hover:bg-purple-400', header: 'bg-purple-900/20 border-purple-600/20', label: 'text-purple-400', svgFill: '#A855F7' },
  green:  { seat: 'bg-green-500',  hover: 'hover:bg-green-400',  header: 'bg-green-900/20 border-green-600/20', label: 'text-green-400', svgFill: '#22C55E' },
  teal:   { seat: 'bg-teal-500',   hover: 'hover:bg-teal-400',   header: 'bg-teal-900/20 border-teal-600/20',  label: 'text-teal-400',  svgFill: '#14B8A6' },
  blue:   { seat: 'bg-blue-500',   hover: 'hover:bg-blue-400',   header: 'bg-blue-900/20 border-blue-600/20',  label: 'text-blue-400',  svgFill: '#3B82F6' },
  gold:   { seat: 'bg-amber-400',  hover: 'hover:bg-amber-300',  header: 'bg-amber-900/20 border-amber-600/20', label: 'text-amber-300', svgFill: '#FFB800' },
  gray:   { seat: 'bg-white/25',   hover: 'hover:bg-white/40',   header: 'bg-white/5 border-white/10',         label: 'text-white/50',  svgFill: 'rgba(255,255,255,0.25)' },
};

function getZoneColors(color: string) {
  return ZONE_COLORS[color] ?? ZONE_COLORS['sky'];
}

// ─────────────────────────────────────────
// COMPONENT
// ─────────────────────────────────────────

interface SeatPickerProps {
  venueConfig?: VenueConfig;  // Optional external override
  price?: number;
}

export default function SeatPicker({ venueConfig: externalConfig, price = 30 }: SeatPickerProps) {
  const [activePreset, setActivePreset] = useState('SIMPLE');
  const [venueConfig, setVenueConfig] = useState<VenueConfig>(externalConfig ?? PRESET_SIMPLE_CONCERT);
  const [selectedSeats, setSelectedSeats] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'grid' | 'svg'>('grid');
  const [zoom, setZoom] = useState(1.0);
  const [presetOpen, setPresetOpen] = useState(false);
  const [showEditor, setShowEditor] = useState(false);
  const [editorFloor, setEditorFloor] = useState(0);
  const [editorZone, setEditorZone] = useState(0);

  const SEAT_PRICE = price;
  const totalPrice = selectedSeats.length * SEAT_PRICE;
  const reservedSeats = venueConfig.reservedSeats ?? [];

  const selectPreset = (value: string) => {
    const preset = PRESETS.find(p => p.value === value);
    if (!preset) return;
    setActivePreset(value);
    setVenueConfig(preset.config);
    setSelectedSeats([]);
    setPresetOpen(false);
  };

  const toggleSeat = (seatId: string, isReserved?: boolean) => {
    if (isReserved) return;
    setSelectedSeats(prev =>
      prev.includes(seatId) ? prev.filter(id => id !== seatId) : [...prev, seatId]
    );
  };

  const handleZoom = (delta: number) => {
    setZoom(prev => Math.min(2.0, Math.max(0.4, +(prev + delta).toFixed(1))));
  };

  // ── Layout Mutation Helpers ────────────────────────
  const mutateVenue = (fn: (draft: VenueConfig) => void) => {
    setVenueConfig(prev => {
      const next = JSON.parse(JSON.stringify(prev)) as VenueConfig;
      fn(next);
      return next;
    });
    setSelectedSeats([]);
    setActivePreset('CUSTOM');
  };

  const updateSection = (fi: number, zi: number, ri: number, si: number, delta: number) => {
    mutateVenue(d => {
      const val = (d.floors[fi].zones[zi].rows[ri].sections[si] ?? 1) + delta;
      d.floors[fi].zones[zi].rows[ri].sections[si] = Math.max(1, val);
    });
  };

  const addSectionBlock = (fi: number, zi: number, ri: number) => {
    mutateVenue(d => {
      d.floors[fi].zones[zi].rows[ri].sections.push(4);
    });
  };

  const removeSectionBlock = (fi: number, zi: number, ri: number, si: number) => {
    mutateVenue(d => {
      const secs = d.floors[fi].zones[zi].rows[ri].sections;
      if (secs.length > 1) secs.splice(si, 1);
    });
  };

  // ── SVG Generator ──────────────────────────────────
  const svgData = useMemo(() => {
    const seatSize = 26;
    const seatGap = 5;
    const rowGap = 8;
    const aisleW = 18;
    const labelW = 42;
    const floorGap = 28;
    const zoneHeaderH = 20;
    const zoneGap = 12;

    let currentY = 0;
    const elements: JSX.Element[] = [];
    let maxWidth = 0;

    venueConfig.floors.forEach((floor, floorIdx) => {
      if (floorIdx > 0) currentY += floorGap;

      // Floor divider
      elements.push(
        <text key={`fl-${floorIdx}`} x={0} y={currentY + 14}
          fill="rgba(255,255,255,0.6)" fontSize="11" fontWeight="900" letterSpacing="5">
          {floor.name}
        </text>
      );
      currentY += 24;

      floor.zones.forEach((zone, zoneIdx) => {
        const colors = getZoneColors(zone.color);
        if (zoneIdx > 0) currentY += zoneGap;

        elements.push(
          <text key={`zn-${floorIdx}-${zoneIdx}`} x={labelW} y={currentY + zoneHeaderH - 5}
            fill={colors.svgFill} fontSize="9" fontWeight="700" letterSpacing="2" opacity="0.8">
            {zone.name.toUpperCase()}
          </text>
        );
        currentY += zoneHeaderH;

        zone.rows.forEach((row, rowIdx) => {
          if (rowIdx > 0) currentY += rowGap;
          const y = currentY;

          // Row label
          elements.push(
            <text key={`rl-${floorIdx}-${zoneIdx}-${rowIdx}`}
              x={labelW - 5} y={y + seatSize / 2 + 4}
              fill="rgba(255,255,255,0.3)" fontSize="10" fontWeight="700" textAnchor="end">
              {row.label}
            </text>
          );

          let currentX = labelW;
          let seatNum = 0;

          row.sections.forEach((cols, secIdx) => {
            if (secIdx > 0) currentX += aisleW;
            for (let i = 0; i < cols; i++) {
              seatNum++;
              const seatId = `${row.label}-${seatNum}`;
              const isSelected = selectedSeats.includes(seatId);
              const isReserved = reservedSeats.includes(seatId);
              const fill = isReserved ? 'rgba(255,255,255,0.1)' : isSelected ? '#FFB800' : colors.svgFill;

              elements.push(
                <rect key={seatId}
                  x={currentX} y={y} width={seatSize} height={seatSize} rx="5"
                  fill={fill} stroke={isSelected ? '#CC9300' : 'rgba(0,0,0,0.2)'} strokeWidth="1.5"
                  className="cursor-pointer hover:opacity-70 transition-opacity"
                  onClick={() => toggleSeat(seatId, isReserved)}
                />
              );
              if (isSelected) {
                elements.push(
                  <circle key={`d-${seatId}`}
                    cx={currentX + seatSize - 3} cy={y + 3} r="3" fill="white" />
                );
              }

              const right = currentX + seatSize;
              if (right > maxWidth) maxWidth = right;
              currentX += seatSize + seatGap;
            }
          });

          currentY = y + seatSize;
        });
      });
    });

    return { elements, totalWidth: maxWidth + 24, totalHeight: currentY + 24 };
  }, [venueConfig, selectedSeats, reservedSeats]);

  const downloadSvg = () => {
    const svgEl = document.getElementById('seating-svg');
    if (!svgEl) return;
    const data = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([data], { type: 'image/svg+xml' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `venue-${activePreset}-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const renderSeat = (seatId: string, isReserved: boolean, isSelected: boolean, color: string, rowLabel: string, seatNum: number) => {
    const colors = getZoneColors(color);
    return (
      <button key={seatId}
        onClick={() => toggleSeat(seatId, isReserved)}
        disabled={isReserved}
        title={seatId}
        className={cn(
          "w-7 h-7 rounded-t-lg text-[8px] font-bold transition-all duration-200 relative flex items-center justify-center border-b-[3px]",
          isReserved
            ? "bg-white/10 text-white/20 cursor-not-allowed border-black/20"
            : isSelected
              ? "bg-gold text-black border-amber-700 shadow-[0_0_12px_rgba(255,184,0,0.5)] scale-110 z-10"
              : `${colors.seat} ${colors.hover} text-white/90 border-black/20 hover:scale-105`
        )}
      >
        {rowLabel}{seatNum}
        {isSelected && !isReserved && (
          <div className="absolute -top-1 -right-1 w-1.5 h-1.5 bg-white rounded-full animate-ping" />
        )}
      </button>
    );
  };

  const allZones = useMemo(() =>
    venueConfig.floors.flatMap(f => f.zones), [venueConfig]);

  return (
    <div className="flex flex-col items-center gap-10 w-full">

      {/* ── TOP CONTROLS ─── */}
      <div className="p-6 rounded-[32px] border border-white/10 bg-white/2 backdrop-blur-md w-full max-w-5xl animate-in slide-in-from-top-4 duration-700">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 justify-between">

          {/* Preset Selector */}
          <div className="flex flex-col gap-2">
            <span className="text-[8px] font-black uppercase tracking-[3px] text-white/30">Venue Preset</span>
            <div className="relative">
              <button
                onClick={() => setPresetOpen(p => !p)}
                className="flex items-center gap-3 bg-black/40 px-4 py-2.5 rounded-2xl border border-white/10 hover:border-gold/30 transition-colors min-w-[220px] justify-between"
              >
                <span className="text-sm font-bold text-white">
                  {PRESETS.find(p => p.value === activePreset)?.label ?? 'Custom'}
                </span>
                <ChevronDown size={14} className={cn("text-white/40 transition-transform duration-300", presetOpen && "rotate-180")} />
              </button>
              {presetOpen && (
                <div className="absolute top-full mt-2 left-0 w-full bg-black/80 border border-white/10 backdrop-blur-2xl rounded-2xl overflow-hidden z-50 shadow-2xl animate-in slide-in-from-top-2 duration-200">
                  {PRESETS.map(p => (
                    <button key={p.value}
                      onClick={() => selectPreset(p.value)}
                      className={cn(
                        "w-full px-4 py-3 text-left text-sm font-medium transition-colors",
                        activePreset === p.value
                          ? "text-gold bg-gold/10"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
            <button
              onClick={() => setSelectedSeats([])}
              className="text-[9px] uppercase tracking-[2px] text-white/30 hover:text-white/60 flex items-center gap-1 mt-0.5 transition-colors"
            >
              <RotateCcw size={9} /> Reset Selections
            </button>
          </div>

          {/* View + Export Controls */}
          <div className="flex items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            <Button variant={viewMode === 'grid' ? 'default' : 'ghost'} size="sm"
              onClick={() => setViewMode('grid')} className="rounded-xl h-9">
              <Layers size={14} className="mr-2" /> Grid
            </Button>
            <Button variant={viewMode === 'svg' ? 'default' : 'ghost'} size="sm"
              onClick={() => setViewMode('svg')} className="rounded-xl h-9">
              <Smartphone size={14} className="mr-2" /> SVG
            </Button>
            <div className="w-px h-6 bg-white/10 mx-1" />
            <Button variant="ghost" size="icon" onClick={downloadSvg}
              className="h-9 w-9 text-gold hover:text-gold hover:bg-gold/10" title="Download SVG">
              <Download size={16} />
            </Button>
          </div>
        </div>

        {/* Venue zone pill summary + Edit toggle */}
        <div className="flex flex-wrap items-center gap-3 mt-5 pt-4 border-t border-white/5">
          {venueConfig.floors.map(floor => (
            <div key={floor.name} className="flex items-center gap-2 flex-wrap">
              <span className="text-[8px] font-black uppercase tracking-[2px] text-white/25 shrink-0">
                {floor.name}:
              </span>
              {floor.zones.map(zone => {
                const colors = getZoneColors(zone.color);
                const seatCount = zone.rows.reduce((acc, r) => acc + r.sections.reduce((a, b) => a + b, 0), 0);
                return (
                  <span key={zone.name}
                    className={cn("text-[9px] font-bold px-2.5 py-1 rounded-full border flex items-center gap-1.5", colors.label, colors.header)}>
                    <span className={cn("w-1.5 h-1.5 rounded-full inline-block", colors.seat)} />
                    {zone.name}
                    <span className="opacity-50 font-normal">({seatCount})</span>
                  </span>
                );
              })}
            </div>
          ))}
          <button
            onClick={() => setShowEditor(p => !p)}
            className={cn(
              "ml-auto flex items-center gap-2 px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase tracking-[2px] transition-colors",
              showEditor
                ? "border-gold/40 bg-gold/10 text-gold"
                : "border-white/10 bg-white/5 text-white/40 hover:text-white hover:border-white/20"
            )}
          >
            <Settings2 size={11} /> Row Config
          </button>
        </div>

        {/* ── ROW CONFIG EDITOR ── */}
        {showEditor && (
          <div className="mt-4 pt-4 border-t border-white/5 animate-in slide-in-from-top-2 duration-300">
            {/* Floor & Zone tabs */}
            <div className="flex flex-wrap gap-2 mb-4">
              {venueConfig.floors.map((floor, fi) =>
                floor.zones.map((zone, zi) => {
                  const colors = getZoneColors(zone.color);
                  const isActive = fi === editorFloor && zi === editorZone;
                  return (
                    <button
                      key={`${fi}-${zi}`}
                      onClick={() => { setEditorFloor(fi); setEditorZone(zi); }}
                      className={cn(
                        "px-3 py-1.5 rounded-xl border text-[9px] font-black uppercase tracking-[1px] transition-all flex items-center gap-1.5",
                        isActive ? `${colors.label} ${colors.header}` : "border-white/10 text-white/30 hover:text-white/60"
                      )}
                    >
                      <span className={cn("w-1.5 h-1.5 rounded-full", colors.seat)} />
                      {floor.name} / {zone.name}
                    </button>
                  );
                })
              )}
            </div>

            {/* Zone row editor */}
            {venueConfig.floors[editorFloor]?.zones[editorZone] && (() => {
              const zone = venueConfig.floors[editorFloor].zones[editorZone];
              const colors = getZoneColors(zone.color);
              return (
                <div className={cn("rounded-2xl border p-4", colors.header)}>
                  <div className="space-y-3">
                    {zone.rows.map((row, ri) => (
                      <div key={ri} className="flex items-center gap-3 flex-wrap">
                        <span className="text-[10px] font-black text-white/50 w-8 text-right shrink-0">{row.label}</span>
                        <div className="flex flex-wrap items-center gap-2">
                          {row.sections.map((count, si) => (
                            <div key={si} className="flex items-center gap-1 bg-black/40 rounded-xl px-2 py-1 border border-white/5 group">
                              <button
                                onClick={() => updateSection(editorFloor, editorZone, ri, si, -1)}
                                className="p-1 text-white/30 hover:text-white transition-colors"
                              >
                                <Minus size={10} />
                              </button>
                              <div className="flex flex-col items-center min-w-[32px]">
                                <span className="text-[7px] text-white/20 uppercase font-black">Blk {si + 1}</span>
                                <span className={cn("text-xs font-black", colors.label)}>{count}</span>
                              </div>
                              <button
                                onClick={() => updateSection(editorFloor, editorZone, ri, si, 1)}
                                className="p-1 text-white/30 hover:text-white transition-colors"
                              >
                                <Plus size={10} />
                              </button>
                              {row.sections.length > 1 && (
                                <button
                                  onClick={() => removeSectionBlock(editorFloor, editorZone, ri, si)}
                                  className="p-1 text-white/10 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                >
                                  <Trash2 size={9} />
                                </button>
                              )}
                            </div>
                          ))}
                          <button
                            onClick={() => addSectionBlock(editorFloor, editorZone, ri)}
                            className="px-2 py-1 rounded-xl border border-dashed border-white/15 text-white/30 hover:text-white/60 text-[9px] font-bold flex items-center gap-1 transition-colors"
                          >
                            <Plus size={9} /> Blk
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })()}
          </div>
        )}
      </div>

      {/* ── SEAT MAP ─── */}
      <div className="w-full relative group">
        {/* Floating Zoom Controls */}
        <div className="absolute bottom-12 right-4 z-50 flex flex-col gap-2 opacity-50 group-hover:opacity-100 transition-opacity duration-300">
          <div className="bg-white/5 border border-white/10 backdrop-blur-3xl rounded-2xl p-1 shadow-2xl flex flex-col items-center">
            <Button variant="ghost" size="icon" onClick={() => handleZoom(0.1)}
              className="h-9 w-9 text-white/50 hover:text-white" title="Zoom In">
              <ZoomIn size={16} />
            </Button>
            <div className="h-px w-5 bg-white/10" />
            <Button variant="ghost" size="icon" onClick={() => setZoom(1.0)}
              className="h-9 w-9 text-gold/60 hover:text-gold" title="Reset Zoom">
              <Maximize size={14} />
            </Button>
            <div className="h-px w-5 bg-white/10" />
            <Button variant="ghost" size="icon" onClick={() => handleZoom(-0.1)}
              className="h-9 w-9 text-white/50 hover:text-white" title="Zoom Out">
              <ZoomOut size={16} />
            </Button>
          </div>
          <div className="bg-black/50 px-2 py-1 rounded-full border border-white/5 text-[8px] font-black text-center text-white/40 uppercase tracking-[2px]">
            {Math.round(zoom * 100)}%
          </div>
        </div>

        <div className="w-full overflow-auto pb-8 scrollbar-hide min-h-[400px]">
          <div className="min-w-max px-4">
            <div
              className="flex flex-col items-center transition-transform duration-300 ease-out"
              style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}
            >
              {viewMode === 'grid' ? (
                /* ── HTML GRID ── */
                <div className="flex flex-col gap-10 w-full">
                  {venueConfig.floors.map((floor, floorIdx) => (
                    <div key={`${floor.name}-${floorIdx}`} className="flex flex-col gap-5">
                      {/* Floor Label */}
                      <div className="flex items-center gap-4">
                        <div className="h-px flex-1 bg-white/10" />
                        <span className="text-[9px] font-black uppercase tracking-[6px] text-white/40 px-4">
                          {floor.name}
                        </span>
                        <div className="h-px flex-1 bg-white/10" />
                      </div>

                      {floor.zones.map((zone, zoneIdx) => {
                        const colors = getZoneColors(zone.color);
                        return (
                          <div key={`${zone.name}-${zoneIdx}`}
                            className={cn("rounded-3xl border p-4 pb-6", colors.header)}>
                            {/* Zone header */}
                            <div className="flex items-center gap-3 mb-4">
                              <div className={cn("w-2 h-2 rounded-full shrink-0", colors.seat)} />
                              <span className={cn("text-[9px] font-black uppercase tracking-[3px]", colors.label)}>
                                {zone.name}
                              </span>
                              <div className="h-px flex-1 bg-white/5" />
                              <span className="text-[8px] text-white/20">
                                {zone.rows.reduce((acc, r) => acc + r.sections.reduce((a, b) => a + b, 0), 0)} seats
                              </span>
                            </div>

                            {/* Rows */}
                            <div className="space-y-2.5">
                              {zone.rows.map((row) => {
                                let seatNum = 0;
                                return (
                                  <div key={row.label} className="flex items-center gap-3">
                                    <div className="w-8 text-[10px] font-black text-white/30 text-right shrink-0">
                                      {row.label}
                                    </div>
                                    <div className="flex items-center gap-0">
                                      {row.sections.map((cols, secIdx) => (
                                        <div key={secIdx} className="flex items-center gap-0">
                                          {secIdx > 0 && <div className="w-5 md:w-7 shrink-0" />}
                                          <div className="flex gap-1">
                                            {Array.from({ length: cols }).map(() => {
                                              seatNum++;
                                              const seatId = `${row.label}-${seatNum}`;
                                              const isReserved = reservedSeats.includes(seatId);
                                              const isSelected = selectedSeats.includes(seatId);
                                              return renderSeat(seatId, isReserved, isSelected, zone.color, row.label, seatNum);
                                            })}
                                          </div>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  ))}
                </div>
              ) : (
                /* ── SVG MAP ── */
                <div className="relative">
                  <div className="absolute -inset-4 bg-white/5 blur-3xl opacity-20" />
                  <svg id="seating-svg"
                    width={svgData.totalWidth} height={svgData.totalHeight}
                    viewBox={`0 0 ${svgData.totalWidth} ${svgData.totalHeight}`}
                    className="rounded-3xl border border-white/5 bg-black/40 p-8 backdrop-blur-sm"
                  >
                    {svgData.elements}
                  </svg>
                </div>
              )}

              {/* Legend */}
              <div className="flex flex-wrap gap-5 pt-8 border-t border-white/5 w-full justify-center mt-8">
                {allZones.map(zone => {
                  const colors = getZoneColors(zone.color);
                  return (
                    <div key={zone.name} className="flex items-center gap-2">
                      <div className={cn("w-3.5 h-3.5 rounded-sm border-b-2 border-black/20", colors.seat)} />
                      <span className="text-[9px] text-white/40 uppercase tracking-widest font-medium">{zone.name}</span>
                    </div>
                  );
                })}
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-sm bg-gold border-b-2 border-amber-700 shadow-[0_0_8px_rgba(255,184,0,0.4)]" />
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-medium">Selected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-sm bg-white/10 border-b-2 border-black/20" />
                  <span className="text-[9px] text-white/40 uppercase tracking-widest font-medium">Reserved</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── FLOATING SELECTION SUMMARY ─── */}
      {selectedSeats.length > 0 && (
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-xl z-50 animate-in slide-in-from-bottom-10 fade-in duration-500">
          <div className="bg-surface/90 border border-white/20 backdrop-blur-3xl rounded-[32px] p-5 shadow-2xl flex items-center justify-between gap-4 border-gold/20">
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 bg-gold/10 rounded-2xl flex items-center justify-center text-gold border border-gold/20 shrink-0">
                <Ticket size={22} />
              </div>
              <div>
                <h4 className="text-[9px] font-black text-white/40 uppercase tracking-[2px] mb-1">
                  {selectedSeats.length} Seats
                </h4>
                <div className="flex gap-1.5 flex-wrap">
                  {selectedSeats.slice(0, 4).map(s => (
                    <span key={s} className="px-1.5 py-0.5 bg-white/5 rounded-md text-[9px] font-bold text-white/70 border border-white/10">
                      {s}
                    </span>
                  ))}
                  {selectedSeats.length > 4 && (
                    <span className="text-[9px] font-bold text-white/30 self-center">+{selectedSeats.length - 4} more</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[9px] font-bold text-white/30 uppercase tracking-[2px]">Total</p>
                <p className="text-2xl font-black text-gold">${totalPrice}</p>
              </div>
              <div className="h-8 w-px bg-white/10" />
              <button onClick={() => setSelectedSeats([])}
                className="p-2.5 text-white/30 hover:text-red-500 transition-colors" title="Clear">
                <Trash2 size={18} />
              </button>
              <button className="bg-gold text-black px-6 py-2.5 rounded-2xl font-black uppercase tracking-widest text-[9px] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-gold/20">
                Book Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
