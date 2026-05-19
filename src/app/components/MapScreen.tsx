import { useNavigate } from 'react-router';
import { Search, MapPin, Heart, AlertTriangle, User } from 'lucide-react';

function CityMapSVG() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="0 0 400 800"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base – warm sandy city ground */}
      <rect width="400" height="800" fill="#f0ebe0" />

      {/* ── ROAD NETWORK ── */}
      {/* Main north–south artery (center) */}
      <rect x="178" y="0" width="32" height="800" fill="#ffffff" />
      {/* Left north–south road */}
      <rect x="52" y="0" width="22" height="800" fill="#fafafa" />
      {/* Right north–south road */}
      <rect x="318" y="0" width="22" height="800" fill="#fafafa" />

      {/* Main east–west road (upper) */}
      <rect x="0" y="228" width="400" height="30" fill="#ffffff" />
      {/* Main east–west road (mid) */}
      <rect x="0" y="470" width="400" height="30" fill="#ffffff" />
      {/* Lower east–west road */}
      <rect x="0" y="680" width="400" height="24" fill="#fafafa" />
      {/* Upper minor road */}
      <rect x="0" y="110" width="400" height="18" fill="#fafafa" />

      {/* Road dashes – center vertical */}
      {[0, 60, 120, 180, 240, 300, 360, 420, 480, 540, 600, 660, 720, 780].map((y) => (
        <rect key={`cv-${y}`} x="193" y={y} width="3" height="36" fill="#e0d8c8" rx="1" />
      ))}
      {/* Road dashes – center horizontal upper */}
      {[0, 60, 120, 180, 240, 300, 360].map((x) => (
        <rect key={`chu-${x}`} x={x} y="242" width="36" height="3" fill="#e0d8c8" rx="1" />
      ))}
      {/* Road dashes – center horizontal mid */}
      {[0, 60, 120, 180, 240, 300, 360].map((x) => (
        <rect key={`chm-${x}`} x={x} y="484" width="36" height="3" fill="#e0d8c8" rx="1" />
      ))}

      {/* ── PARK (left center block) ── */}
      <rect x="74" y="258" width="104" height="212" rx="6" fill="#c5e0b4" />
      <rect x="78" y="262" width="96" height="204" rx="4" fill="#b8d9a3" />
      {/* Park path */}
      <path d="M126 262 Q110 330 126 398 Q142 440 126 466" stroke="#a0c878" strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Park trees */}
      <circle cx="95" cy="285" r="12" fill="#78b857" />
      <circle cx="125" cy="278" r="10" fill="#6aad4a" />
      <circle cx="155" cy="288" r="11" fill="#78b857" />
      <circle cx="90" cy="320" r="9" fill="#6aad4a" />
      <circle cx="158" cy="318" r="10" fill="#78b857" />
      <circle cx="95" cy="365" r="11" fill="#6aad4a" />
      <circle cx="152" cy="358" r="9" fill="#78b857" />
      <circle cx="105" cy="415" r="10" fill="#6aad4a" />
      <circle cx="155" cy="420" r="11" fill="#78b857" />
      <circle cx="90" cy="445" r="8" fill="#6aad4a" />
      <circle cx="148" cy="450" r="9" fill="#78b857" />
      {/* Park pond */}
      <ellipse cx="130" cy="390" rx="18" ry="12" fill="#88c4e8" opacity="0.8" />
      <ellipse cx="130" cy="390" rx="14" ry="9" fill="#6eb8e0" opacity="0.5" />
      {/* Park label */}
      <text x="126" y="338" textAnchor="middle" fill="#3a7d20" fontSize="9" fontFamily="sans-serif" fontWeight="600">City Park</text>

      {/* ── BUILDINGS – Top-left block (0-52, 0-110) ── */}
      <rect x="4" y="6" width="40" height="36" rx="2" fill="#dbd5ca" />
      <rect x="4" y="50" width="25" height="52" rx="2" fill="#d2ccbf" />
      <rect x="32" y="50" width="12" height="52" rx="2" fill="#cec8bc" />

      {/* ── BUILDINGS – Top-left block (0-52, 128-228) ── */}
      <rect x="4" y="134" width="40" height="40" rx="2" fill="#dbd5ca" />
      <rect x="4" y="180" width="18" height="42" rx="2" fill="#d2ccbf" />
      <rect x="26" y="180" width="18" height="42" rx="2" fill="#cec8bc" />

      {/* ── BUILDINGS – Top-center block (74-178, 0-110) ── */}
      <rect x="78" y="6" width="50" height="30" rx="2" fill="#d6d0c5" />
      <rect x="134" y="6" width="36" height="45" rx="2" fill="#dbd5ca" />
      <rect x="78" y="42" width="34" height="60" rx="2" fill="#cec8bc" />
      <rect x="118" y="60" width="52" height="42" rx="2" fill="#d2ccbf" />

      {/* ── BUILDINGS – Top-right block (210-318, 0-110) ── */}
      <rect x="214" y="6" width="56" height="40" rx="2" fill="#dbd5ca" />
      <rect x="278" y="6" width="32" height="30" rx="2" fill="#d6d0c5" />
      <rect x="214" y="52" width="38" height="50" rx="2" fill="#cec8bc" />
      <rect x="260" y="52" width="50" height="50" rx="2" fill="#d2ccbf" />

      {/* ── BUILDINGS – Far-right block (340-400, 0-228) ── */}
      <rect x="344" y="6" width="52" height="55" rx="2" fill="#dbd5ca" />
      <rect x="344" y="68" width="30" height="40" rx="2" fill="#d2ccbf" />
      <rect x="380" y="68" width="16" height="40" rx="2" fill="#cec8bc" />
      <rect x="344" y="116" width="52" height="104" rx="2" fill="#d6d0c5" />

      {/* ── BUILDINGS – Top-right block (340-400, 128-228) ── */}
      <rect x="344" y="134" width="52" height="88" rx="2" fill="#d2ccbf" />

      {/* ── BUILDINGS – Center block (210-318, 128-228) ── */}
      <rect x="214" y="128" width="40" height="50" rx="2" fill="#dbd5ca" />
      <rect x="260" y="128" width="50" height="30" rx="2" fill="#d6d0c5" />
      <rect x="214" y="184" width="94" height="38" rx="2" fill="#cec8bc" />

      {/* ── BUILDINGS – Middle-center block (210-318, 258-470) ── */}
      <rect x="214" y="260" width="44" height="55" rx="2" fill="#dbd5ca" />
      <rect x="264" y="260" width="46" height="36" rx="2" fill="#d6d0c5" />
      <rect x="214" y="322" width="94" height="40" rx="2" fill="#d2ccbf" />
      <rect x="214" y="368" width="40" height="94" rx="2" fill="#cec8bc" />
      <rect x="262" y="368" width="48" height="60" rx="2" fill="#dbd5ca" />
      <rect x="262" y="436" width="48" height="26" rx="2" fill="#d6d0c5" />

      {/* ── BUILDINGS – Far-right middle (340-400, 258-470) ── */}
      <rect x="344" y="260" width="52" height="50" rx="2" fill="#d2ccbf" />
      <rect x="344" y="318" width="30" height="144" rx="2" fill="#dbd5ca" />
      <rect x="380" y="318" width="16" height="80" rx="2" fill="#d6d0c5" />
      <rect x="380" y="404" width="16" height="58" rx="2" fill="#cec8bc" />

      {/* ── BUILDINGS – Lower-left block (0-52, 258-470) ── */}
      <rect x="4" y="260" width="40" height="50" rx="2" fill="#d6d0c5" />
      <rect x="4" y="318" width="40" height="60" rx="2" fill="#dbd5ca" />
      <rect x="4" y="386" width="40" height="76" rx="2" fill="#cec8bc" />

      {/* ── BUILDINGS – Lower-left-center (74-178, 500-680) ── */}
      <rect x="78" y="502" width="44" height="55" rx="2" fill="#dbd5ca" />
      <rect x="130" y="502" width="40" height="36" rx="2" fill="#d6d0c5" />
      <rect x="78" y="564" width="92" height="40" rx="2" fill="#d2ccbf" />
      <rect x="78" y="612" width="44" height="60" rx="2" fill="#cec8bc" />
      <rect x="130" y="612" width="40" height="60" rx="2" fill="#dbd5ca" />

      {/* ── BUILDINGS – Lower-left (0-52, 500-680) ── */}
      <rect x="4" y="502" width="40" height="60" rx="2" fill="#d6d0c5" />
      <rect x="4" y="570" width="40" height="102" rx="2" fill="#d2ccbf" />

      {/* ── BUILDINGS – Lower-center (210-318, 500-680) ── */}
      <rect x="214" y="502" width="56" height="48" rx="2" fill="#dbd5ca" />
      <rect x="278" y="502" width="32" height="70" rx="2" fill="#d6d0c5" />
      <rect x="214" y="558" width="94" height="40" rx="2" fill="#cec8bc" />
      <rect x="214" y="606" width="44" height="66" rx="2" fill="#d2ccbf" />
      <rect x="264" y="606" width="44" height="44" rx="2" fill="#dbd5ca" />

      {/* ── BUILDINGS – Far-right lower (340-400, 500-680) ── */}
      <rect x="344" y="502" width="52" height="44" rx="2" fill="#cec8bc" />
      <rect x="344" y="554" width="52" height="118" rx="2" fill="#dbd5ca" />

      {/* ── BUILDINGS – Bottom blocks ── */}
      <rect x="4" y="706" width="40" height="60" rx="2" fill="#d6d0c5" />
      <rect x="4" y="774" width="40" height="22" rx="2" fill="#d2ccbf" />
      <rect x="78" y="706" width="92" height="50" rx="2" fill="#cec8bc" />
      <rect x="78" y="764" width="44" height="32" rx="2" fill="#dbd5ca" />
      <rect x="130" y="764" width="40" height="32" rx="2" fill="#d6d0c5" />
      <rect x="214" y="706" width="94" height="44" rx="2" fill="#d2ccbf" />
      <rect x="214" y="758" width="44" height="38" rx="2" fill="#dbd5ca" />
      <rect x="264" y="758" width="44" height="38" rx="2" fill="#cec8bc" />
      <rect x="344" y="706" width="52" height="90" rx="2" fill="#d6d0c5" />

      {/* ── STREET LABELS ── */}
      <text
        x="194"
        y="218"
        textAnchor="middle"
        fill="#9e9688"
        fontSize="8"
        fontFamily="sans-serif"
        transform="rotate(-90 194 218)"
      >
        Main Ave
      </text>
      <text x="200" y="462" textAnchor="middle" fill="#9e9688" fontSize="8" fontFamily="sans-serif">
        Park Road
      </text>
      <text
        x="63"
        y="100"
        textAnchor="middle"
        fill="#9e9688"
        fontSize="7"
        fontFamily="sans-serif"
        transform="rotate(-90 63 100)"
      >
        Oak St
      </text>

      {/* ── USER LOCATION DOT ── */}
      <circle cx="194" cy="530" r="20" fill="#1565c0" opacity="0.12" />
      <circle cx="194" cy="530" r="13" fill="#1976d2" opacity="0.25" />
      <circle cx="194" cy="530" r="7" fill="#1976d2" />
      <circle cx="194" cy="530" r="3.5" fill="#ffffff" />

      {/* ── DESTINATION PIN (park entrance) ── */}
      <path
        d="M126 270 C126 259 132 252 140 252 C148 252 154 259 154 270 C154 283 140 296 140 296 C140 296 126 283 126 270Z"
        fill="#c62828"
      />
      <circle cx="140" cy="269" r="5" fill="#ffffff" />
    </svg>
  );
}

export function MapScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex flex-col relative overflow-hidden">
      {/* Realistic map background */}
      <div className="absolute inset-0">
        <CityMapSVG />
      </div>

      {/* Top overlay controls */}
      <div className="relative z-10 px-5 pt-10 space-y-3">
        {/* Profile button – top left only (hamburger removed) */}
        <div className="flex items-center">
          <button
            onClick={() => navigate('/profile')}
            className="w-12 h-12 bg-white rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors"
            style={{ boxShadow: '0 4px 14px rgba(0,0,0,0.18)' }}
          >
            <User className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Search bar */}
        <div
          onClick={() => navigate('/route-planner')}
          className="bg-white rounded-2xl px-4 py-3.5 flex items-center space-x-3 cursor-pointer"
          style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.18)' }}
        >
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0" />
          <span className="text-gray-400 flex-1 text-sm">Search destinations...</span>
          <MapPin className="w-5 h-5 text-blue-600 flex-shrink-0" />
        </div>
      </div>

      {/* Bottom action buttons */}
      <div
        className="absolute bottom-8 left-5 right-5 z-10 flex items-center space-x-3"
      >
        <button
          className="flex-1 bg-white rounded-2xl px-5 py-4 flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all"
          style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.18)' }}
        >
          <Heart className="w-5 h-5 text-blue-600" />
          <span className="font-semibold text-gray-700">Save</span>
        </button>
        <button
          onClick={() => navigate('/safety-alert')}
          className="flex-1 bg-white rounded-2xl px-5 py-4 flex items-center justify-center space-x-2 hover:bg-gray-50 transition-all"
          style={{ boxShadow: '0 4px 18px rgba(0,0,0,0.18)' }}
        >
          <AlertTriangle className="w-5 h-5 text-orange-500" />
          <span className="font-semibold text-gray-700">Report</span>
        </button>
      </div>
    </div>
  );
}
