import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Project {
    id: number;
    title: string;
    date: string;
    slides: number;
    status: 'Completed' | 'Processing' | 'Draft';
    thumbnail: string;
    size?: string;
}

interface ProjectContextType {
    projects: Project[];
    addProject: (project: Omit<Project, 'id' | 'date'>) => void;
    deleteProject: (id: number) => void;
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined);

export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
};

export const ProjectProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [projects, setProjects] = useState<Project[]>(() => {
        const saved = localStorage.getItem('learnova_projects');
        return saved ? JSON.parse(saved) : [
            { id: 1, title: 'Q4 Marketing Strategy', date: 'Nov 20, 2025', slides: 12, size: '4.2 MB', status: 'Completed', thumbnail: 'bg-gradient-to-br from-primary/20 to-purple-500/20' },
            { id: 2, title: 'Project Alpha Pitch', date: 'Nov 19, 2025', slides: 8, size: '2.1 MB', status: 'Processing', thumbnail: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20' },
            { id: 3, title: 'History 101: Romans', date: 'Nov 15, 2025', slides: 24, size: '8.5 MB', status: 'Draft', thumbnail: 'bg-gradient-to-br from-orange-500/20 to-red-500/20' },
        ];
    });

    useEffect(() => {
        localStorage.setItem('learnova_projects', JSON.stringify(projects));
    }, [projects]);

    const addProject = (project: Omit<Project, 'id' | 'date'>) => {
        const newProject: Project = {
            ...project,
            id: Date.now(),
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        };
        setProjects(prev => [newProject, ...prev]);
    };

    const deleteProject = (id: number) => {
        setProjects(prev => prev.filter(p => p.id !== id));
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, deleteProject }}>
            {children}
        </ProjectContext.Provider>
    );
};
