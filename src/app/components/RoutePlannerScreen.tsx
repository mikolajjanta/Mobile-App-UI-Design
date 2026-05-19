import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  Navigation,
  Clock,
  Route,
  Accessibility,
  Footprints,
  Lightbulb,
  VolumeX,
  Shield,
} from 'lucide-react';

type FilterKey = 'barrierFree' | 'smoothSurface' | 'wellLit' | 'sensoryComfort';

interface FilterChipProps {
  active: boolean;
  onToggle: () => void;
  icon: React.ReactNode;
  activeIcon?: React.ReactNode;
  label: string;
  description: string;
  activeColor: 'blue' | 'amber' | 'green';
}

function FilterChip({ active, onToggle, icon, label, description, activeColor }: FilterChipProps) {
  const colorMap = {
    blue: {
      border: active ? 'border-blue-500' : 'border-transparent',
      bg: active ? 'bg-blue-50' : 'bg-gray-50',
      iconBg: active ? 'bg-blue-100' : 'bg-white',
      iconColor: active ? 'text-blue-600' : 'text-gray-500',
      label: active ? 'text-blue-700' : 'text-gray-700',
    },
    amber: {
      border: active ? 'border-amber-400' : 'border-transparent',
      bg: active ? 'bg-amber-50' : 'bg-gray-50',
      iconBg: active ? 'bg-amber-100' : 'bg-white',
      iconColor: active ? 'text-amber-600' : 'text-gray-500',
      label: active ? 'text-amber-700' : 'text-gray-700',
    },
    green: {
      border: active ? 'border-green-400' : 'border-transparent',
      bg: active ? 'bg-green-50' : 'bg-gray-50',
      iconBg: active ? 'bg-green-100' : 'bg-white',
      iconColor: active ? 'text-green-600' : 'text-gray-500',
      label: active ? 'text-green-700' : 'text-gray-700',
    },
  };

  const c = colorMap[activeColor];

  return (
    <button
      onClick={onToggle}
      className={`rounded-2xl p-4 flex flex-col items-start space-y-2.5 border-2 transition-all active:scale-95 min-h-[108px] ${c.border} ${c.bg}`}
    >
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.iconBg}`}>
        <span className={c.iconColor}>{icon}</span>
      </div>
      <div className="text-left">
        <p className={`text-sm ${c.label}`} style={{ fontWeight: 600 }}>
          {label}
        </p>
        <p className="text-xs text-gray-400 leading-snug mt-0.5">{description}</p>
      </div>
    </button>
  );
}

export function RoutePlannerScreen() {
  const navigate = useNavigate();
  const [filters, setFilters] = useState<Record<FilterKey, boolean>>({
    barrierFree: false,
    smoothSurface: false,
    wellLit: false,
    sensoryComfort: false,
  });

  const toggle = (key: FilterKey) =>
    setFilters((prev) => ({ ...prev, [key]: !prev[key] }));

  const activeCount = Object.values(filters).filter(Boolean).length;

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      {/* Header */}
      <div className="bg-white border-b border-gray-100 px-6 pt-10 pb-4 flex items-center flex-shrink-0">
        <button
          onClick={() => navigate('/map')}
          className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
        >
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="ml-4 text-lg font-semibold text-gray-900">Plan Route</h1>
      </div>

      {/* Origin / Destination */}
      <div className="px-6 pt-4 pb-4 border-b border-gray-100 flex-shrink-0">
        <div className="space-y-3">
          <div className="flex items-center space-x-3">
            <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0" />
            <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3">
              <p className="text-gray-900 font-semibold text-sm">My Location</p>
              <p className="text-xs text-gray-500">Current position</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Navigation className="w-4 h-4 text-red-500 flex-shrink-0" fill="currentColor" />
            <div className="flex-1 bg-gray-50 rounded-xl px-4 py-3">
              <p className="text-gray-900 font-semibold text-sm">Central Park Entrance</p>
              <p className="text-xs text-gray-500">5th Ave & 72nd St</p>
            </div>
          </div>
        </div>
      </div>

      {/* Scrollable filter + route area */}
      <div className="flex-1 px-5 pt-5 pb-4 overflow-y-auto">

        {/* Safest Route – always-on primary chip */}
        <button className="w-full mb-5 bg-blue-600 text-white rounded-2xl px-4 py-3.5 flex items-center space-x-3 shadow-md shadow-blue-600/20">
          <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold flex-1 text-left">Safest Route</span>
          <div className="w-5 h-5 bg-white/20 rounded-full flex items-center justify-center">
            <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        </button>

        {/* ── Terrain Options ── */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Terrain Options
        </p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <FilterChip
            active={filters.barrierFree}
            onToggle={() => toggle('barrierFree')}
            icon={<Accessibility className="w-5 h-5" />}
            label="Barrier-Free"
            description="No stairs · ramp access · stroller-friendly"
            activeColor="blue"
          />
          <FilterChip
            active={filters.smoothSurface}
            onToggle={() => toggle('smoothSurface')}
            icon={<Footprints className="w-5 h-5" />}
            label="Smooth Surface"
            description="Avoids cobblestones & broken pavement"
            activeColor="blue"
          />
        </div>

        {/* ── Time & Environment ── */}
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
          Time &amp; Environment
        </p>
        <div className="grid grid-cols-2 gap-3 mb-5">
          <FilterChip
            active={filters.wellLit}
            onToggle={() => toggle('wellLit')}
            icon={<Lightbulb className="w-5 h-5" />}
            label="Well-Lit Paths"
            description="Night-safety optimized routes"
            activeColor="amber"
          />
          <FilterChip
            active={filters.sensoryComfort}
            onToggle={() => toggle('sensoryComfort')}
            icon={<VolumeX className="w-5 h-5" />}
            label="Sensory Comfort"
            description="Avoids noise, crowds & construction"
            activeColor="green"
          />
        </div>

        {/* ── Recommended Route Card ── */}
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-5 border-2 border-blue-100">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900">Recommended Route</h3>
            <div className="flex items-center space-x-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full" />
              {activeCount > 0 && (
                <span className="text-xs text-blue-600 font-medium">
                  {activeCount} filter{activeCount > 1 ? 's' : ''} active
                </span>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-6 mb-4">
            <div className="flex items-center space-x-2">
              <Clock className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">12 min</p>
                <p className="text-xs text-gray-600">Duration</p>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Route className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-2xl font-bold text-gray-900">1.2 km</p>
                <p className="text-xs text-gray-600">Distance</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => navigate('/active-navigation')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold shadow-lg shadow-blue-600/30 transition-all"
          >
            Start Navigation
          </button>
        </div>
      </div>
    </div>
  );
}
