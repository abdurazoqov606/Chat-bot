
import React from 'react';
import { Project } from '../types';

interface ProjectListProps {
  projects: Project[];
  onSelectProject: (id: string) => void;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onSelectProject }) => {
  return (
    <div className="p-4 space-y-4">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-white">Mening Loyihalarim</h2>
        <button className="bg-indigo-600 hover:bg-indigo-500 text-white p-2 rounded-lg transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
        </button>
      </div>
      
      {projects.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-slate-500">
          <svg className="w-16 h-16 mb-4 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" /></svg>
          <p>Hozircha loyihalar yo'q</p>
        </div>
      ) : (
        <div className="grid gap-4">
          {projects.map((project) => (
            <div 
              key={project.id}
              onClick={() => onSelectProject(project.id)}
              className="bg-slate-800/50 border border-slate-700 p-4 rounded-xl hover:bg-slate-800 transition-all cursor-pointer group"
            >
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-white font-semibold group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                  <p className="text-slate-400 text-xs mt-1">{project.description}</p>
                </div>
                <span className={`text-[10px] px-2 py-1 rounded-md font-bold uppercase ${
                  project.language === 'Kotlin' ? 'bg-orange-500/20 text-orange-400' :
                  project.language === 'Java' ? 'bg-red-500/20 text-red-400' :
                  'bg-indigo-500/20 text-indigo-400'
                }`}>
                  {project.language}
                </span>
              </div>
              <div className="mt-4 flex items-center text-[10px] text-slate-500">
                <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                O'zgartirilgan: {project.lastModified}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectList;
