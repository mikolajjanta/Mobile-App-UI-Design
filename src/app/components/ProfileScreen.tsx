import { useNavigate } from 'react-router';
import {
  ArrowLeft,
  User,
  MapPin,
  Shield,
  Phone,
  Lock,
  ChevronRight,
  LogOut,
} from 'lucide-react';

interface MenuItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export function ProfileScreen() {
  const navigate = useNavigate();

  const menuItems: MenuItem[] = [
    {
      icon: <User className="w-5 h-5 text-blue-600" />,
      title: 'Personal Info',
      description: 'Edit name, email, and photo',
    },
    {
      icon: <MapPin className="w-5 h-5 text-blue-600" />,
      title: 'Saved Safe Routes',
      description: 'View and manage your saved routes',
    },
    {
      icon: <Shield className="w-5 h-5 text-blue-600" />,
      title: 'Default Safety Preferences',
      description: 'Configure barrier-free, lighting & sensory filters',
    },
    {
      icon: <Phone className="w-5 h-5 text-blue-600" />,
      title: 'Emergency Contacts',
      description: 'Add contacts for SOS alerts',
    },
    {
      icon: <Lock className="w-5 h-5 text-blue-600" />,
      title: 'Change Password',
      description: 'Update your security credentials',
    },
  ];

  return (
    <div className="h-screen bg-gray-50 flex flex-col overflow-hidden">
      {/* Blue gradient header – safe area padding at top (pt-10 clears 28 px notch) */}
      <div className="bg-gradient-to-br from-blue-600 to-blue-700 px-6 pt-10 pb-16 flex-shrink-0">
        <button
          onClick={() => navigate('/map')}
          className="p-2 -ml-2 hover:bg-white/10 rounded-full transition-colors mb-4"
        >
          <ArrowLeft className="w-6 h-6 text-white" />
        </button>

        <div className="flex flex-col items-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-blue-500 rounded-3xl flex items-center justify-center shadow-xl mb-3">
            <span className="text-3xl font-bold text-white">SR</span>
          </div>
          <h1 className="text-xl font-bold text-white mb-1">User's Profile</h1>
          <p className="text-blue-100 text-sm">user@softroute.com</p>
        </div>
      </div>

      {/* Scrollable content – negative margin overlaps the header for card effect */}
      <div className="flex-1 -mt-8 px-5 overflow-y-auto pb-6">
        {/* Menu card – rounded top to visually float over header */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-4">
          {menuItems.map((item, index) => (
            <button
              key={index}
              className={`w-full px-4 py-4 flex items-center space-x-4 hover:bg-gray-50 active:bg-gray-100 transition-colors ${
                index !== 0 ? 'border-t border-gray-100' : ''
              }`}
            >
              {/* Icon container – explicit 44 px target */}
              <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                {item.icon}
              </div>

              {/* Text */}
              <div className="flex-1 text-left min-w-0">
                <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                <p className="text-xs text-gray-500 leading-snug mt-0.5 truncate">{item.description}</p>
              </div>

              {/* Chevron – clear navigation affordance */}
              <ChevronRight className="w-5 h-5 text-gray-300 flex-shrink-0" />
            </button>
          ))}
        </div>

        {/* Log out */}
        <button
          onClick={() => navigate('/welcome')}
          className="w-full bg-white border-2 border-red-200 text-red-600 hover:bg-red-50 active:bg-red-100 py-4 rounded-2xl transition-all flex items-center justify-center space-x-2 shadow-sm"
        >
          <LogOut className="w-5 h-5" />
          <span className="font-semibold">Log out</span>
        </button>

        <p className="mt-5 text-center text-xs text-gray-400">SoftRoute v1.0.0 · Navigate safely</p>
      </div>
    </div>
  );
}
