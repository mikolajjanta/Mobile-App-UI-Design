import { useNavigate } from 'react-router';
import { ArrowLeft, ArrowRight, ArrowUp, TrendingUp } from 'lucide-react';

export function RouteDetailsScreen() {
  const navigate = useNavigate();

  const steps = [
    {
      icon: <ArrowLeft className="w-5 h-5 text-blue-600" />,
      instruction: 'Turn left after the park',
      distance: '50m'
    },
    {
      icon: <ArrowUp className="w-5 h-5 text-blue-600" />,
      instruction: 'Walk straight for 200m on well-lit path',
      distance: '200m'
    },
    {
      icon: <ArrowRight className="w-5 h-5 text-blue-600" />,
      instruction: 'Turn right onto Madison Avenue',
      distance: '100m'
    },
    {
      icon: <ArrowUp className="w-5 h-5 text-blue-600" />,
      instruction: 'Continue straight through the plaza',
      distance: '150m'
    },
    {
      icon: <TrendingUp className="w-5 h-5 text-blue-600" />,
      instruction: 'Slight right onto the pedestrian pathway',
      distance: '80m'
    },
    {
      icon: <ArrowLeft className="w-5 h-5 text-blue-600" />,
      instruction: 'Turn left at the traffic light',
      distance: '120m'
    },
    {
      icon: <ArrowUp className="w-5 h-5 text-blue-600" />,
      instruction: 'Walk straight to destination',
      distance: '200m'
    }
  ];

  return (
    <div className="h-screen bg-white flex flex-col">
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center">
        <button onClick={() => navigate('/route-planner')} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6 text-gray-700" />
        </button>
        <h1 className="ml-4 text-lg font-semibold text-gray-900">Route Details</h1>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pt-6 pb-6">
        <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-5 mb-6 border border-blue-100">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-gray-900">Safe Route to Central Park</h2>
            <div className="bg-green-500 px-3 py-1 rounded-full text-xs font-semibold text-white">
              SAFE
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <span>12 min</span>
            <span>•</span>
            <span>1.2 km</span>
            <span>•</span>
            <span>7 steps</span>
          </div>
        </div>

        <div className="space-y-3">
          {steps.map((step, index) => (
            <div key={index} className="bg-white border-2 border-gray-100 rounded-xl p-4 hover:border-blue-200 transition-colors">
              <div className="flex items-start space-x-4">
                <div className="bg-blue-50 rounded-lg p-2 mt-0.5">
                  {step.icon}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <span className="font-semibold text-gray-900 text-sm">Step {index + 1}</span>
                    <span className="text-xs text-gray-500 bg-gray-50 px-2 py-1 rounded-full">{step.distance}</span>
                  </div>
                  <p className="text-gray-700">{step.instruction}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 bg-green-50 border-2 border-green-200 rounded-xl p-4 flex items-start space-x-3">
          <div className="bg-green-500 rounded-full p-1 mt-0.5">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <div>
            <p className="font-semibold text-green-900 mb-1">All clear!</p>
            <p className="text-sm text-green-700">This route avoids all danger zones and is well-lit throughout.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
