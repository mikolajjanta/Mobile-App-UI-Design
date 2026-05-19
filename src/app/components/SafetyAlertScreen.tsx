import { useState } from 'react';
import { useNavigate } from 'react-router';
import { AlertTriangle, X, MapPin, Volume2, ShieldAlert, Accessibility, Navigation } from 'lucide-react';

export function SafetyAlertScreen() {
  const navigate = useNavigate();
  const [reportType, setReportType] = useState<string | null>(null);
  const [showConfirmation, setShowConfirmation] = useState(false);

  const reportCategories = [
    { id: 'noise', icon: <Volume2 className="w-6 h-6" />, label: 'High Noise', color: 'bg-orange-100 text-orange-600', border: 'border-orange-200' },
    { id: 'crowd', icon: <ShieldAlert className="w-6 h-6" />, label: 'Crowded/Mob', color: 'bg-red-100 text-red-600', border: 'border-red-200' },
    { id: 'obstacle', icon: <Accessibility className="w-6 h-6" />, label: 'Blocked Path', color: 'bg-yellow-100 text-yellow-600', border: 'border-yellow-200' },
    { id: 'wildlife', icon: <AlertTriangle className="w-6 h-6" />, label: 'Wildlife', color: 'bg-green-100 text-green-600', border: 'border-green-200' },
  ];

  const handleReportSubmit = () => {
    if (reportType) {
      setShowConfirmation(true);
      setTimeout(() => {
        navigate(-1); // Go back to previous screen
      }, 2000);
    }
  };

  if (showConfirmation) {
    return (
      <div className="h-full min-h-screen bg-white flex flex-col items-center justify-center px-6">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mb-6 animate-fade-in-up">
          <svg className="w-10 h-10 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2 animate-fade-in-up">Report Submitted!</h2>
        <p className="text-gray-500 text-center animate-fade-in-up-delay">Thank you for helping keep the community safe.</p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-screen bg-gray-50 flex flex-col px-6 relative">
      <div className="pt-12 pb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Report an Issue</h1>
        <button
          onClick={() => navigate(-1)}
          className="w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-100 transition-colors"
        >
          <X className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto pb-24">
        <p className="text-gray-600 mb-6">
          Alert other users about temporary hazards or issues on this route.
        </p>

        {/* Location Context */}
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-8 flex items-center space-x-4">
          <div className="bg-blue-50 p-3 rounded-full">
            <MapPin className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Current Location</p>
            <p className="font-semibold text-gray-900">5th Avenue & 72nd St</p>
          </div>
        </div>

        <h3 className="font-semibold text-gray-900 mb-4">Select Category</h3>
        <div className="grid grid-cols-2 gap-4 mb-8">
          {reportCategories.map((category) => (
            <button
              key={category.id}
              onClick={() => setReportType(category.id)}
              className={`flex flex-col items-center justify-center p-6 rounded-2xl border-2 transition-all ${
                reportType === category.id
                  ? `border-blue-600 bg-blue-50 shadow-md`
                  : `border-transparent bg-white shadow-sm hover:border-gray-200`
              }`}
            >
              <div className={`p-4 rounded-full mb-3 ${category.color}`}>
                {category.icon}
              </div>
              <span className="font-semibold text-gray-900">{category.label}</span>
            </button>
          ))}
        </div>
        
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
           <label className="block text-sm font-medium text-gray-700 mb-2">Additional Details (Optional)</label>
           <textarea 
             className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent"
             rows={3}
             placeholder="E.g., Construction noise is extremely loud here..."
           ></textarea>
        </div>
      </div>

      <div className="absolute bottom-0 inset-x-0 bg-white p-6 border-t border-gray-100">
        <button
          onClick={handleReportSubmit}
          disabled={!reportType}
          className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all ${
            reportType
              ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/30'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Submit Report
        </button>
      </div>
    </div>
  );
}
