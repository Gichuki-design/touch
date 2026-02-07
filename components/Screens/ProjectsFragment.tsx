import React from 'react';
import { PROJECTS } from '../../constants';
import { ExternalLink, Tag } from 'lucide-react';

export const ProjectsFragment: React.FC = () => {
  return (
    <div className="space-y-6 animate-[fadeIn_0.5s_ease-out]">
        <h2 className="text-2xl font-bold text-white mb-2">Featured Projects</h2>
        <p className="text-gray-400 text-sm mb-6">A selection of my recent works.</p>

        <div className="space-y-6">
            {PROJECTS.map((project) => (
                <div key={project.id} className="group bg-gray-900 rounded-3xl overflow-hidden border border-gray-800 hover:border-indigo-500/50 transition-all duration-300">
                    <div className="h-40 overflow-hidden relative">
                        <img 
                            src={project.image} 
                            alt={project.title} 
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent opacity-80" />
                    </div>
                    <div className="p-5">
                        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-full bg-gray-800 text-gray-300 border border-gray-700">
                                    <Tag size={10} />
                                    {tag}
                                </span>
                            ))}
                        </div>

                        <a 
                            href={project.link}
                            className="inline-flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
                        >
                            View Project <ExternalLink size={14} />
                        </a>
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};
