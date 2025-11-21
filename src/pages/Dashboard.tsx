import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Clock, FileText, TrendingUp, MoreVertical, Play, Edit } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { useProjects } from '../context/ProjectContext';

const Dashboard = () => {
    const navigate = useNavigate();
    const { projects } = useProjects();

    const stats = [
        { label: 'Presentations', value: projects.length.toString(), icon: <FileText className="w-5 h-5 text-primary" />, change: '+2 this week' },
        { label: 'Time Saved', value: '18h', icon: <Clock className="w-5 h-5 text-accent-purple" />, change: 'Avg. 1.5h/ppt' },
        { label: 'Engagement', value: '94%', icon: <TrendingUp className="w-5 h-5 text-accent-cyan" />, change: '+5% vs avg' },
    ];

    const recentProjects = projects.slice(0, 3);

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    const handleNavigateToEditor = () => {
        navigate('/editor');
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Dashboard</h1>
                    <p className="text-white/50">Welcome back, Alex. Here's what's happening.</p>
                </div>
                <Link to="/upload">
                    <Button variant="3d" icon={<Plus className="w-5 h-5" />}>
                        New Presentation
                    </Button>
                </Link>
            </div>

            {/* Stats Grid */}
            <motion.div
                variants={container}
                initial="hidden"
                animate="show"
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
            >
                {stats.map((stat, idx) => (
                    <motion.div key={idx} variants={item}>
                        <Card tiltEffect className="p-6 flex items-center justify-between group">
                            <div>
                                <p className="text-white/50 text-sm font-medium mb-1">{stat.label}</p>
                                <h3 className="text-3xl font-bold">{stat.value}</h3>
                                <p className="text-xs text-green-400 mt-2">{stat.change}</p>
                            </div>
                            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                {stat.icon}
                            </div>
                        </Card>
                    </motion.div>
                ))}
            </motion.div>

            {/* Recent Projects */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold">Recent Projects</h2>
                    <Link to="/history" className="text-sm text-primary hover:text-primary-hover">View All</Link>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {recentProjects.map((project) => (
                        <motion.div key={project.id} variants={item}>
                            <Card className="group cursor-pointer hover:border-primary/30 overflow-hidden p-0">
                                {/* Thumbnail */}
                                <div className={`h-40 w-full ${project.thumbnail} relative p-6 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105`}>
                                    <div className="flex justify-between items-start">
                                        <span className={`px-2 py-1 rounded-md text-xs font-bold backdrop-blur-md ${project.status === 'Completed' ? 'bg-green-500/20 text-green-400' :
                                            project.status === 'Processing' ? 'bg-blue-500/20 text-blue-400' :
                                                'bg-white/10 text-white/60'
                                            }`}>
                                            {project.status}
                                        </span>
                                        <button className="p-1 hover:bg-black/20 rounded-full transition-colors">
                                            <MoreVertical className="w-4 h-4 text-white/70" />
                                        </button>
                                    </div>

                                    {/* Hover Overlay Actions */}
                                    <div className="absolute inset-0 bg-dark/60 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <Button size="sm" variant="primary" icon={<Play className="w-3 h-3" />} onClick={handleNavigateToEditor}>Present</Button>
                                        <Button size="sm" variant="ghost" className="bg-white/10 hover:bg-white/20" onClick={handleNavigateToEditor}><Edit className="w-4 h-4" /></Button>
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-5">
                                    <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">{project.title}</h3>
                                    <div className="flex items-center justify-between text-sm text-white/40">
                                        <span>{project.slides} slides</span>
                                        <span>{project.date}</span>
                                    </div>
                                </div>
                            </Card>
                        </motion.div>
                    ))}

                    {/* Create New Card */}
                    <motion.div variants={item}>
                        <Link to="/upload">
                            <Card className="h-full min-h-[280px] border-dashed border-2 border-white/10 bg-transparent hover:bg-white/5 hover:border-primary/50 flex flex-col items-center justify-center gap-4 text-white/40 hover:text-primary transition-all group">
                                <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform group-hover:bg-primary/10">
                                    <Plus className="w-8 h-8" />
                                </div>
                                <span className="font-medium">Create New Project</span>
                            </Card>
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;
