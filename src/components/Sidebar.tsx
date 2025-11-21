import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, FolderOpen, LayoutTemplate, History, Settings, HelpCircle, LogOut, Sparkles } from 'lucide-react';
import { cn } from '../utils/cn';

const Sidebar = () => {
    const location = useLocation();

    const links = [
        { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
        { name: 'New Project', path: '/upload', icon: <Sparkles className="w-5 h-5" /> },
        { name: 'My Projects', path: '/projects', icon: <FolderOpen className="w-5 h-5" /> },
        { name: 'Templates', path: '/templates', icon: <LayoutTemplate className="w-5 h-5" /> },
        { name: 'History', path: '/history', icon: <History className="w-5 h-5" /> },
    ];

    const bottomLinks = [
        { name: 'Settings', path: '/settings', icon: <Settings className="w-5 h-5" /> },
        { name: 'Help & Support', path: '/help', icon: <HelpCircle className="w-5 h-5" /> },
    ];

    const isActive = (path: string) => location.pathname === path;

    return (
        <div className="w-64 h-screen fixed left-0 top-0 bg-dark-lighter/50 backdrop-blur-xl border-r border-white/5 flex flex-col z-40 hidden lg:flex">
            <div className="p-6">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 flex items-center justify-center bg-gradient-to-br from-primary to-secondary rounded-lg shadow-lg group-hover:shadow-primary/50 transition-all">
                        <Sparkles className="w-5 h-5 text-white" />
                    </div>
                    <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                        Learnova
                    </span>
                </Link>
            </div>

            <div className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
                <div className="text-xs font-semibold text-white/40 uppercase tracking-wider px-4 mb-2">Menu</div>
                {links.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group relative overflow-hidden",
                            isActive(link.path)
                                ? "bg-primary/10 text-white"
                                : "text-white/60 hover:text-white hover:bg-white/5"
                        )}
                    >
                        {isActive(link.path) && (
                            <motion.div
                                layoutId="activeSidebar"
                                className="absolute inset-0 bg-primary/10 rounded-xl"
                                initial={false}
                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                            />
                        )}
                        <span className={cn("relative z-10", isActive(link.path) ? "text-primary" : "group-hover:text-white")}>
                            {link.icon}
                        </span>
                        <span className="relative z-10 font-medium">{link.name}</span>
                    </Link>
                ))}
            </div>

            <div className="p-4 border-t border-white/5 space-y-2">
                {bottomLinks.map((link) => (
                    <Link
                        key={link.path}
                        to={link.path}
                        className={cn(
                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-white/60 hover:text-white hover:bg-white/5"
                        )}
                    >
                        <span>{link.icon}</span>
                        <span className="font-medium">{link.name}</span>
                    </Link>
                ))}
                <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 text-red-400/70 hover:text-red-400 hover:bg-red-400/10">
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Sign Out</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
