import React from 'react';
import { SOCIAL_LINKS } from '../../constants';
import { ArrowUpRight } from 'lucide-react';

export const HomeFragment: React.FC = () => {
  return (
    <div className="space-y-8 animate-[fadeIn_0.5s_ease-out]">
      {/* Hero Section */}
      <div className="relative p-6 rounded-3xl bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-white/10 overflow-hidden">
        <div className="relative z-10">
          <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-indigo-300 text-xs font-medium mb-4 backdrop-blur-md">
            Full Stack Developer
          </span>
          <h1 className="text-3xl font-bold text-white mb-2 leading-tight">
            Building digital <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              masterpieces
            </span>
          </h1>
          <p className="text-gray-400 text-sm mb-6 max-w-[80%]">
            Transforming ideas into seamless mobile and web experiences using modern technologies.
          </p>
          <button className="px-5 py-2 bg-white text-black rounded-lg text-sm font-semibold hover:bg-gray-200 transition-colors">
            View Resume
          </button>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-20 rotate-12">
           <svg width="150" height="150" viewBox="0 0 24 24" fill="currentColor" className="text-white">
               <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5L12 22l10-8.5-5-2.5-5 2.5z"/>
           </svg>
        </div>
      </div>

      {/* Social Intents */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4 px-2">Connect With Me</h3>
        <div className="grid grid-cols-2 gap-4">
          {SOCIAL_LINKS.map((social) => (
            <a 
              key={social.name}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`${social.color} bg-opacity-10 hover:bg-opacity-20 border border-white/5 p-4 rounded-2xl flex items-center justify-between group transition-all duration-300`}
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${social.color} text-white`}>
                   {social.icon}
                </div>
                <span className="font-medium text-gray-200">{social.name}</span>
              </div>
              <ArrowUpRight size={16} className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          ))}
        </div>
      </div>

       {/* Quick Stats or Highlights */}
       <div className="grid grid-cols-3 gap-4">
           {[
               { label: "Projects", val: "20+" },
               { label: "Exp", val: "5 Yrs" },
               { label: "Clients", val: "15+" }
           ].map((stat, i) => (
               <div key={i} className="bg-gray-900/50 border border-gray-800 p-4 rounded-2xl text-center">
                   <div className="text-xl font-bold text-white mb-1">{stat.val}</div>
                   <div className="text-xs text-gray-500 uppercase tracking-wider">{stat.label}</div>
               </div>
           ))}
       </div>
    </div>
  );
};
