import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ArrowLeft, Shield, Mountain, Lightbulb } from 'lucide-react';

export function PreferencesScreen() {
  const navigate = useNavigate();
  const [preferences, setPreferences] = useState({
    safestRoute: true,
    avoidTerrain: false,
    avoidDarkAreas: true,
  });

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="h-screen bg-white flex flex-col">
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center">
        <button onClick={() => navigate('/welcome')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 px-6 pt-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">
          Set your route preferences
        </h1>
        <p className="text-gray-600 mb-8">
          Tell us what you want to avoid
        </p>

        <div className="space-y-4">
          <div
            onClick={() => togglePreference('safestRoute')}
            className={`border-2 rounded-2xl p-5 flex items-start space-x-4 cursor-pointer transition-all ${
              preferences.safestRoute
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
              preferences.safestRoute ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
            }`}>
              {preferences.safestRoute && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Shield className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Safest route</h3>
              </div>
              <p className="text-sm text-gray-600">Minimize crime and risk zones</p>
            </div>
          </div>

          <div
            onClick={() => togglePreference('avoidTerrain')}
            className={`border-2 rounded-2xl p-5 flex items-start space-x-4 cursor-pointer transition-all ${
              preferences.avoidTerrain
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
              preferences.avoidTerrain ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
            }`}>
              {preferences.avoidTerrain && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Mountain className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Avoid uneven terrain</h3>
              </div>
              <p className="text-sm text-gray-600">No hills, steps, or rough pavement</p>
            </div>
          </div>

          <div
            onClick={() => togglePreference('avoidDarkAreas')}
            className={`border-2 rounded-2xl p-5 flex items-start space-x-4 cursor-pointer transition-all ${
              preferences.avoidDarkAreas
                ? 'border-blue-600 bg-blue-50'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
              preferences.avoidDarkAreas ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
            }`}>
              {preferences.avoidDarkAreas && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1">
                <Lightbulb className="w-5 h-5 text-blue-600" />
                <h3 className="font-semibold text-gray-900">Avoid poorly lit areas</h3>
              </div>
              <p className="text-sm text-gray-600">Night-mode preference for well-lit streets</p>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <button
          onClick={() => navigate('/map')}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-semibold shadow-lg shadow-blue-600/30 transition-all"
        >
          Save
        </button>
      </div>
    </div>
  );
}
