import React from 'react';
import { Screen } from '../../types';
import { Home, Briefcase, MessageSquare } from 'lucide-react';

interface BottomNavProps {
  activeScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ activeScreen, onNavigate }) => {
  const navItems = [
    { label: 'Home', icon: <Home size={24} />, screen: Screen.HOME },
    { label: 'Projects', icon: <Briefcase size={24} />, screen: Screen.PROJECTS },
    { label: 'Chat', icon: <MessageSquare size={24} />, screen: Screen.AI_CHAT },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-gray-800 z-30 pb-safe">
      <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
        {navItems.map((item) => {
          const isActive = activeScreen === item.screen;
          return (
            <button
              key={item.label}
              onClick={() => onNavigate(item.screen)}
              className="relative flex flex-col items-center justify-center w-full h-full gap-1"
            >
              {isActive && (
                <div className="absolute -top-[1px] w-12 h-[2px] bg-gradient-to-r from-indigo-500 to-purple-500 shadow-[0_0_10px_rgba(99,102,241,0.5)]" />
              )}
              <div className={`transition-colors duration-200 ${isActive ? 'text-indigo-400' : 'text-gray-500'}`}>
                {item.icon}
              </div>
              <span className={`text-[10px] font-medium transition-colors duration-200 ${isActive ? 'text-indigo-400' : 'text-gray-600'}`}>
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
