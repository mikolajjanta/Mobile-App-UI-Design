import { useEffect } from 'react';
import { useNavigate } from 'react-router';

export function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/welcome');
    }, 2500);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex flex-col items-center justify-center px-6">
      <div className="mb-8 animate-fade-in">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl flex items-center justify-center shadow-2xl shadow-blue-600/30">
          <span className="text-6xl font-bold text-white tracking-tight">SR</span>
        </div>
      </div>
      <h1 className="text-4xl font-bold text-blue-900 mb-2 animate-fade-in-up">
        SoftRoute
      </h1>
      <p className="text-blue-700 text-center max-w-xs animate-fade-in-up-delay">
        Navigate safely, walk confidently
      </p>
    </div>
  );
}
