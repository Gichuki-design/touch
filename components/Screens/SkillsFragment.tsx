import React from 'react';
import { SKILLS } from '../../constants';
import * as Icons from 'lucide-react';

export const SkillsFragment: React.FC = () => {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
        <h2 className="text-2xl font-bold text-white mb-6">Technical Skills</h2>
        <div className="space-y-4">
            {SKILLS.map((skill) => {
                // Dynamic Icon rendering
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                const IconComponent = (Icons as any)[skill.icon] || Icons.Code;
                
                return (
                    <div key={skill.name} className="bg-gray-900/50 border border-gray-800 p-4 rounded-2xl">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                                <IconComponent size={24} />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-semibold text-white">{skill.name}</h3>
                                <p className="text-xs text-gray-500">Advanced Proficiency</p>
                            </div>
                            <span className="text-sm font-bold text-indigo-400">{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-2 w-full bg-gray-800 rounded-full overflow-hidden">
                            <div 
                                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                                style={{ width: `${skill.level}%` }}
                            />
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
  );
};
