import React, { useState } from 'react';
import { Button } from '../ui/Button';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

interface AuthProps {
  onLogin: () => void;
}

export const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 relative overflow-hidden">
        {/* Background Effects */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
             <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[100px]"></div>
             <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[100px]"></div>
        </div>

        <div className="z-10 w-full max-w-sm">
            <div className="text-center mb-10">
                <h2 className="text-3xl font-bold text-white mb-2">
                    {isLogin ? "Welcome Back!" : "Create Account"}
                </h2>
                <p className="text-gray-400">
                    {isLogin ? "Please sign in to continue" : "Join the portfolio experience"}
                </p>
            </div>

            <div className="space-y-4">
                {!isLogin && (
                    <div className="relative">
                        <User className="absolute left-4 top-3.5 text-gray-500" size={20} />
                        <input 
                            type="text" 
                            placeholder="Full Name" 
                            className="w-full bg-gray-900/50 border border-gray-800 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600"
                        />
                    </div>
                )}
                
                <div className="relative">
                    <Mail className="absolute left-4 top-3.5 text-gray-500" size={20} />
                    <input 
                        type="email" 
                        placeholder="Email Address" 
                        className="w-full bg-gray-900/50 border border-gray-800 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600"
                    />
                </div>

                <div className="relative">
                    <Lock className="absolute left-4 top-3.5 text-gray-500" size={20} />
                    <input 
                        type="password" 
                        placeholder="Password" 
                        className="w-full bg-gray-900/50 border border-gray-800 text-white rounded-xl py-3 pl-12 pr-4 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all placeholder-gray-600"
                    />
                </div>

                <Button 
                    variant="primary" 
                    fullWidth 
                    className="mt-6"
                    onClick={onLogin}
                >
                    {isLogin ? "Sign In" : "Sign Up"}
                    <ArrowRight size={18} />
                </Button>
            </div>

            <div className="mt-8 text-center">
                <p className="text-gray-500 text-sm">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="ml-2 text-indigo-400 font-medium hover:text-indigo-300 transition-colors"
                    >
                        {isLogin ? "Register" : "Login"}
                    </button>
                </p>
            </div>
        </div>
    </div>
  );
};
