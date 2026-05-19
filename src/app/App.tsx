import { RouterProvider } from 'react-router';
import { router } from './routes';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4 sm:p-8">
      <div className="w-full max-w-[400px] h-[800px] max-h-screen bg-white rounded-[3rem] shadow-2xl overflow-hidden border-[8px] border-gray-900 relative">
        {/* Dynamic Island / Notch Simulation */}
        <div className="absolute top-0 inset-x-0 h-7 flex justify-center z-50 pointer-events-none">
          <div className="w-32 h-6 bg-gray-900 rounded-b-3xl"></div>
        </div>
        <div className="w-full h-full overflow-y-auto overflow-x-hidden relative">
          <RouterProvider router={router} />
        </div>
      </div>
    </div>
  );
}