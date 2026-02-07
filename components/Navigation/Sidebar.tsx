import React from 'react';
import { Screen } from '../../types';
import { 
  X, 
  Home, 
  User, 
  Briefcase, 
  Cpu, 
  Settings, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (screen: Screen) => void;
  onLogout: () => void;
  activeScreen: Screen;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  isOpen, 
  onClose, 
  onNavigate, 
  onLogout,
  activeScreen
}) => {
  const menuItems = [
    { label: 'Home', icon: <Home size={20} />, screen: Screen.HOME },
    { label: 'Projects', icon: <Briefcase size={20} />, screen: Screen.PROJECTS },
    { label: 'Skills', icon: <Cpu size={20} />, screen: Screen.SKILLS },
    { label: 'About', icon: <User size={20} />, screen: Screen.ABOUT },
    { label: 'AI Chat', icon: <Cpu size={20} />, screen: Screen.AI_CHAT }, // Using AI Chat here
    { label: 'Settings', icon: <Settings size={20} />, screen: Screen.SETTINGS },
    { label: 'Help', icon: <HelpCircle size={20} />, screen: Screen.HELP },
  ];

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`fixed inset-0 bg-black/80 backdrop-blur-sm z-40 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div 
        className={`fixed top-0 left-0 bottom-0 w-72 bg-gray-900 border-r border-gray-800 z-50 transform transition-transform duration-300 ease-out shadow-2xl ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              Menu
            </h2>
            <button onClick={onClose} className="p-2 hover:bg-gray-800 rounded-full text-gray-400 hover:text-white transition-colors">
              <X size={24} />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2 no-scrollbar">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => {
                  onNavigate(item.screen);
                  onClose();
                }}
                className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${
                  activeScreen === item.screen 
                    ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30' 
                    : 'text-gray-400 hover:bg-gray-800 hover:text-white'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>

          <div className="pt-6 border-t border-gray-800 mt-4">
             <button
                onClick={() => {
                  onLogout();
                  onClose();
                }}
                className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-red-400 hover:bg-red-900/10 transition-colors"
              >
                <LogOut size={20} />
                <span className="font-medium">Logout</span>
              </button>
          </div>
        </div>
      </div>
    </>
  );
};
