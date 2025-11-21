import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Star, Eye } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { cn } from '../utils/cn';
import { useProjects } from '../context/ProjectContext';

const Templates = () => {
    const [activeCategory, setActiveCategory] = useState('All');
    const [previewTemplate, setPreviewTemplate] = useState<typeof templates[0] | null>(null);
    const navigate = useNavigate();
    const { addProject } = useProjects();

    const categories = ['All', 'Modern', 'Minimal', 'Creative', 'Academic', 'Business'];

    const templates = [
        { id: 1, title: 'Neon Future', category: 'Modern', image: 'bg-gradient-to-br from-primary to-secondary', users: '1.2k' },
        { id: 2, title: 'Clean Slate', category: 'Minimal', image: 'bg-gradient-to-br from-gray-200 to-gray-400', users: '850' },
        { id: 3, title: 'Tech Startup', category: 'Business', image: 'bg-gradient-to-br from-blue-600 to-cyan-400', users: '2.4k' },
        { id: 4, title: 'Artistic Flow', category: 'Creative', image: 'bg-gradient-to-br from-pink-500 to-orange-400', users: '560' },
        { id: 5, title: 'Research Pro', category: 'Academic', image: 'bg-gradient-to-br from-emerald-600 to-teal-400', users: '1.1k' },
        { id: 6, title: 'Dark Mode', category: 'Modern', image: 'bg-gradient-to-br from-gray-900 to-gray-700', users: '3.5k' },
    ];

    const filteredTemplates = activeCategory === 'All'
        ? templates
        : templates.filter(t => t.category === activeCategory);

    const handleUseTemplate = (templateId: number) => {
        const template = templates.find(t => t.id === templateId);
        if (template) {
            addProject({
                title: `${template.title} Presentation`,
                slides: 10,
                status: 'Draft',
                thumbnail: template.image,
                size: '1.2 MB'
            });
            navigate('/editor');
        }
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold">Template Library</h1>
                    <p className="text-white/50">Choose from our collection of AI-optimized designs</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                        <input
                            type="text"
                            placeholder="Search templates..."
                            className="w-full h-10 bg-white/5 border border-white/10 rounded-xl pl-10 pr-4 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-all"
                        />
                    </div>
                    <Button variant="outline" icon={<Filter className="w-4 h-4" />}>Filters</Button>
                </div>
            </div>

            {/* Categories */}
            <div className="flex gap-2 overflow-x-auto pb-2">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={cn(
                            "px-4 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap",
                            activeCategory === cat
                                ? "bg-primary text-white shadow-lg shadow-primary/20"
                                : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
                        )}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredTemplates.map((template) => (
                    <Card key={template.id} tiltEffect className="group p-0 overflow-hidden cursor-pointer">
                        <div className={cn("h-48 w-full relative p-4 flex flex-col justify-between transition-transform duration-500 group-hover:scale-105", template.image)}>
                            <div className="flex justify-between items-start">
                                <span className="bg-black/40 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded">
                                    {template.category}
                                </span>
                                {template.id === 1 && (
                                    <span className="bg-yellow-500 text-black text-xs font-bold px-2 py-1 rounded flex items-center gap-1">
                                        <Star className="w-3 h-3 fill-current" /> Featured
                                    </span>
                                )}
                            </div>

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-dark/80 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                <Button size="sm" variant="primary" onClick={() => handleUseTemplate(template.id)}>Use Template</Button>
                                <Button
                                    size="sm"
                                    variant="ghost"
                                    className="bg-white/10 hover:bg-white/20"
                                    icon={<Eye className="w-4 h-4" />}
                                    onClick={() => setPreviewTemplate(template)}
                                >
                                    Preview
                                </Button>
                            </div>
                        </div>

                        <div className="p-5">
                            <div className="flex items-center justify-between mb-2">
                                <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{template.title}</h3>
                                <span className="text-xs text-white/40">{template.users} uses</span>
                            </div>
                            <div className="flex gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className="w-6 h-4 bg-white/10 rounded-sm" />
                                ))}
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            {/* Preview Modal */}
            <Modal
                isOpen={!!previewTemplate}
                onClose={() => setPreviewTemplate(null)}
                title={previewTemplate?.title || 'Template Preview'}
                className="max-w-3xl"
            >
                <div className="space-y-6">
                    <div className={cn("w-full h-64 rounded-xl flex items-center justify-center", previewTemplate?.image)}>
                        <span className="text-2xl font-bold text-white drop-shadow-lg">{previewTemplate?.title}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-4">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="h-24 bg-white/5 rounded-lg border border-white/10 flex items-center justify-center">
                                <span className="text-white/20 text-sm">Slide {i + 1}</span>
                            </div>
                        ))}
                    </div>

                    <div className="space-y-2">
                        <h4 className="font-bold text-white">Description</h4>
                        <p className="text-white/60 text-sm leading-relaxed">
                            This {previewTemplate?.category.toLowerCase()} template features a clean and modern design, perfect for professional presentations.
                            It includes 15+ unique slide layouts, custom icons, and data visualization components.
                        </p>
                    </div>

                    <div className="flex justify-end gap-3 pt-4">
                        <Button variant="ghost" onClick={() => setPreviewTemplate(null)}>Close</Button>
                        <Button variant="primary" onClick={() => {
                            if (previewTemplate) handleUseTemplate(previewTemplate.id);
                        }}>Use This Template</Button>
                    </div>
                </div>
            </Modal>
        </div>
    );
};

export default Templates;
