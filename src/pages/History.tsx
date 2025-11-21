import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Calendar, FileText, Download, Edit, Trash2 } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { cn } from '../utils/cn';
import { useProjects } from '../context/ProjectContext';

const History = () => {
    const navigate = useNavigate();
    const { projects, deleteProject } = useProjects();

    const handleEdit = () => {
        navigate('/editor');
    };

    const handleDownload = () => {
        alert('Download started...');
    };

    return (
        <div className="space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold">Project History</h1>
                    <p className="text-white/50">Manage your past presentations</p>
                </div>
            </div>

            <Card className="overflow-hidden p-0 border-white/5 bg-white/5">
                <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 text-sm font-medium text-white/50">
                    <div className="col-span-5">Project Name</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-2">Size</div>
                    <div className="col-span-1 text-right">Actions</div>
                </div>

                <div className="divide-y divide-white/5">
                    {projects.map((project, idx) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.05 }}
                            className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group"
                        >
                            <div className="col-span-5 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                    <FileText className="w-5 h-5" />
                                </div>
                                <div>
                                    <h3 className="font-medium group-hover:text-primary transition-colors">{project.title}</h3>
                                    <p className="text-xs text-white/40">{project.slides} slides</p>
                                </div>
                            </div>

                            <div className="col-span-2 text-sm text-white/60 flex items-center gap-2">
                                <Calendar className="w-4 h-4" />
                                {project.date}
                            </div>

                            <div className="col-span-2">
                                <span className={cn(
                                    "px-2 py-1 rounded-full text-xs font-medium",
                                    project.status === 'Completed' ? "bg-green-500/20 text-green-400" :
                                        project.status === 'Processing' ? "bg-blue-500/20 text-blue-400" :
                                            "bg-white/10 text-white/60"
                                )}>
                                    {project.status}
                                </span>
                            </div>

                            <div className="col-span-2 text-sm text-white/60">
                                {project.size}
                            </div>

                            <div className="col-span-1 flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
                                    title="Edit"
                                    onClick={handleEdit}
                                >
                                    <Edit className="w-4 h-4" />
                                </button>
                                <button
                                    className="p-2 hover:bg-white/10 rounded-lg text-white/70 hover:text-white transition-colors"
                                    title="Download"
                                    onClick={handleDownload}
                                >
                                    <Download className="w-4 h-4" />
                                </button>
                                <button
                                    className="p-2 hover:bg-white/10 rounded-lg text-red-400/70 hover:text-red-400 transition-colors"
                                    title="Delete"
                                    onClick={() => deleteProject(project.id)}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </Card>
        </div>
    );
};

export default History;
