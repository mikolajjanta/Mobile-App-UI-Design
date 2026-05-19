import { useNavigate } from 'react-router';
import { MapPin, Shield, Navigation } from 'lucide-react';

export function WelcomeScreen() {
  const navigate = useNavigate();

  return (
    <div className="h-screen bg-white flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="mb-12 relative">
          <div className="w-48 h-48 bg-gradient-to-br from-blue-100 to-blue-50 rounded-full flex items-center justify-center">
            <div className="absolute top-6 left-8">
              <Shield className="w-16 h-16 text-blue-400" strokeWidth={1.5} />
            </div>
            <Navigation className="w-20 h-20 text-blue-600" strokeWidth={1.5} />
            <div className="absolute bottom-8 right-6">
              <MapPin className="w-14 h-14 text-blue-500" strokeWidth={1.5} />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-3 text-center">
          Welcome to SoftRoute
        </h1>
        <p className="text-gray-600 text-center max-w-sm mb-12">
          Your personal safety companion for smarter, safer routes
        </p>

        <div className="w-full max-w-sm space-y-4">
          <button
            onClick={() => navigate('/login')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-2xl font-bold shadow-lg shadow-blue-600/30 transition-all text-lg"
          >
            Log in
          </button>
          <button
            onClick={() => navigate('/register')}
            className="w-full bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 py-4 rounded-2xl font-bold transition-all text-lg"
          >
            Register
          </button>
        </div>
      </div>

      <div className="pb-8 text-center text-xs text-gray-400">
        By continuing, you agree to our Terms & Conditions
      </div>
    </div>
  );
}
