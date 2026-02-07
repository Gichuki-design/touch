import React, { useState } from 'react';
import { Screen } from './types';
import { Splash } from './components/Screens/Splash';
import { Auth } from './components/Screens/Auth';
import { MainLayout } from './components/MainLayout';

const App: React.FC = () => {
  const [currentScreen, setCurrentScreen] = useState<Screen>(Screen.SPLASH);

  const handleSplashFinish = () => {
    setCurrentScreen(Screen.AUTH);
  };

  const handleLogin = () => {
    setCurrentScreen(Screen.HOME);
  };

  const handleLogout = () => {
    setCurrentScreen(Screen.AUTH);
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-black shadow-2xl overflow-hidden relative selection:bg-indigo-500 selection:text-white">
      {/* 
        We use a max-w-md container to simulate a mobile frame on desktop, 
        but on mobile devices this will naturally take full width.
      */}
      
      {currentScreen === Screen.SPLASH && (
        <Splash onFinish={handleSplashFinish} />
      )}

      {currentScreen === Screen.AUTH && (
        <Auth onLogin={handleLogin} />
      )}

      {/* 
        All other screens are handled within MainLayout (Home, Projects, etc)
        which acts as the authenticated "Activity" 
      */}
      {(currentScreen !== Screen.SPLASH && currentScreen !== Screen.AUTH) && (
        <MainLayout onLogout={handleLogout} />
      )}
    </div>
  );
};

export default App;
