import React, { useState } from 'react';
import { Screen } from '../types';
import { Sidebar } from './Navigation/Sidebar';
import { BottomNav } from './Navigation/BottomNav';
import { Menu, Bell } from 'lucide-react';
import { HomeFragment } from './Screens/HomeFragment';
import { ProjectsFragment } from './Screens/ProjectsFragment';
import { SkillsFragment } from './Screens/SkillsFragment';
import { AIFragment } from './Screens/AIFragment';

interface MainLayoutProps {
  onLogout: () => void;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ onLogout }) => {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [activeScreen, setActiveScreen] = useState<Screen>(Screen.HOME);

  const renderContent = () => {
    switch (activeScreen) {
      case Screen.HOME: return <HomeFragment />;
      case Screen.PROJECTS: return <ProjectsFragment />;
      case Screen.SKILLS: return <SkillsFragment />;
      case Screen.AI_CHAT: return <AIFragment />;
      case Screen.ABOUT: 
        return <div className="p-4 text-center text-gray-400">About Section Placeholder</div>;
      case Screen.SETTINGS:
        return <div className="p-4 text-center text-gray-400">Settings Section Placeholder</div>;
      case Screen.HELP:
        return <div className="p-4 text-center text-gray-400">Help Section Placeholder</div>;
      default: return <HomeFragment />;
    }
  };

  return (
    <div className="min-h-screen bg-black pb-20">
      <Sidebar 
        isOpen={isDrawerOpen} 
        onClose={() => setIsDrawerOpen(false)} 
        onNavigate={setActiveScreen}
        onLogout={onLogout}
        activeScreen={activeScreen}
      />

      {/* Top Bar */}
      <header className="sticky top-0 left-0 right-0 bg-black/80 backdrop-blur-md z-20 px-4 py-4 flex items-center justify-between border-b border-gray-800/50">
        <button 
          onClick={() => setIsDrawerOpen(true)}
          className="p-2 -ml-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-full transition-colors"
        >
          <Menu size={24} />
        </button>
        
        <div className="font-bold text-lg bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
          {activeScreen === Screen.AI_CHAT ? 'Assistant' : 
           activeScreen.charAt(0) + activeScreen.slice(1).toLowerCase()}
        </div>

        <button className="p-2 -mr-2 text-gray-300 hover:text-white hover:bg-gray-800 rounded-full transition-colors relative">
          <Bell size={24} />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-black"></span>
        </button>
      </header>

      {/* Main Content Area */}
      <main className="p-4 min-h-[calc(100vh-140px)]">
        {renderContent()}
      </main>

      <BottomNav activeScreen={activeScreen} onNavigate={setActiveScreen} />
    </div>
  );
};
