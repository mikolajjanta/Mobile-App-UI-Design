import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, ArrowUp, X, AlertTriangle, CheckCircle } from 'lucide-react';

export function ActiveNavigationScreen() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [arrived, setArrived] = useState(false);

  useEffect(() => {
    if (progress < 100 && !arrived) {
      const interval = setInterval(() => {
        setProgress(p => {
          if (p >= 100) {
            setArrived(true);
            return 100;
          }
          return p + 0.5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [progress, arrived]);

  return (
    <div className="h-full min-h-screen bg-gray-100 flex flex-col relative overflow-hidden">
      {/* Map Background */}
      <div className="absolute inset-0 bg-blue-50">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            linear-gradient(rgba(200, 220, 240, 0.4) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200, 220, 240, 0.4) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px'
        }}></div>

        {/* The Route Path */}
        <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <path
            d="M 50 350 L 150 250 L 150 150 L 300 50"
            fill="none"
            stroke="#cbd5e1"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M 50 350 L 150 250 L 150 150 L 300 50"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1000"
            strokeDashoffset={1000 - (progress / 100) * 1000}
            className="transition-all duration-100 ease-linear"
          />
        </svg>

        {/* Destination Pin */}
        <div className="absolute top-[35px] left-[285px] w-8 h-8">
          <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white">
            <div className="w-3 h-3 bg-white rounded-full"></div>
          </div>
        </div>

        {/* Live User Dot */}
        <div
          className="absolute w-12 h-12 transition-all duration-100 ease-linear"
          style={{
            // Approximation to follow the path (M 50 350 -> 150 250 -> 150 150 -> 300 50)
            left: progress < 33 ? 50 + (progress / 33) * 100 : progress < 66 ? 150 : 150 + ((progress - 66) / 34) * 150,
            top: progress < 33 ? 350 - (progress / 33) * 100 : progress < 66 ? 250 - ((progress - 33) / 33) * 100 : 150 - ((progress - 66) / 34) * 100,
            transform: 'translate(-50%, -50%)'
          }}
        >
          <div className="relative flex items-center justify-center w-full h-full">
            <div className="w-6 h-6 bg-blue-600 rounded-full border-4 border-white shadow-xl z-10"></div>
            <div className="absolute w-12 h-12 bg-blue-400 rounded-full opacity-40 animate-ping"></div>
          </div>
        </div>
      </div>

      {/* Top Banner (Navigation Instructions) */}
      <div className="relative z-20 px-4 pt-6">
        <div className="bg-blue-600 rounded-3xl shadow-xl p-4 flex items-center space-x-4">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <ArrowUp className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-blue-100 text-sm font-medium">Head north on</p>
            <h2 className="text-white text-xl font-bold">5th Avenue</h2>
          </div>
          <div className="w-14 h-14 bg-blue-700/50 rounded-2xl flex flex-col items-center justify-center">
            <span className="text-white font-bold text-lg leading-none">{Math.max(0, 300 - progress * 3).toFixed(0)}</span>
            <span className="text-blue-200 text-xs">m</span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="relative z-20 mt-4 px-4 flex justify-between items-start pointer-events-none">
        <button onClick={() => navigate('/route-details')} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center pointer-events-auto">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <button onClick={() => navigate('/route-planner')} className="w-12 h-12 bg-white rounded-full shadow-lg flex items-center justify-center pointer-events-auto">
          <X className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      {/* Bottom Panel (Trip info) */}
      <div className="absolute bottom-0 inset-x-0 bg-white rounded-t-[2rem] shadow-[0_-10px_40px_rgba(0,0,0,0.1)] p-6 z-20">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6"></div>
        
        {arrived ? (
          <div className="text-center animate-fade-in-up">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">You've Arrived</h2>
            <p className="text-gray-500 mb-6">Safely reached your destination.</p>
            <button
              onClick={() => navigate('/map')}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-600/30 transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <div>
            <div className="flex items-end justify-between mb-6">
              <div>
                <h3 className="text-3xl font-bold text-blue-600">{Math.ceil(12 * (1 - progress/100))} min</h3>
                <p className="text-gray-500 text-sm font-medium mt-1">Arrival at {new Date(Date.now() + Math.ceil(12 * (1 - progress/100)) * 60000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
              </div>
              <div className="text-right">
                <h3 className="text-2xl font-bold text-gray-900">{(1.2 * (1 - progress/100)).toFixed(1)} km</h3>
                <p className="text-gray-500 text-sm font-medium mt-1">remaining</p>
              </div>
            </div>

            <div className="flex space-x-4">
              <button
                onClick={() => navigate('/route-details')}
                className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-900 py-4 rounded-2xl font-semibold transition-all text-center"
              >
                Steps
              </button>
              <button
                onClick={() => navigate('/safety-alert')}
                className="flex-1 bg-orange-100 hover:bg-orange-200 text-orange-600 py-4 rounded-2xl font-semibold transition-all text-center flex items-center justify-center space-x-2"
              >
                <AlertTriangle className="w-5 h-5" />
                <span>Report</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
