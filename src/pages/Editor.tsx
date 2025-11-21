import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Layout, Palette, Type, Download, Play, Share2, ArrowLeft } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { cn } from '../utils/cn';

const Editor = () => {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [viewMode, setViewMode] = useState<'split' | 'new' | 'old'>('split');

    const slides = [
        { id: 1, title: 'Introduction', oldContent: 'Bullet points text...', newContent: 'Visual Hero Section' },
        { id: 2, title: 'Market Analysis', oldContent: 'Table of numbers...', newContent: 'Interactive Charts' },
        { id: 3, title: 'Our Solution', oldContent: 'Long paragraph...', newContent: '3D Product Model' },
        { id: 4, title: 'Timeline', oldContent: 'Simple list...', newContent: 'Animated Roadmap' },
        { id: 5, title: 'Conclusion', oldContent: 'Thank you text...', newContent: 'Call to Action' },
    ];

    const tools = [
        { icon: <Layout className="w-5 h-5" />, label: 'Templates' },
        { icon: <Palette className="w-5 h-5" />, label: 'Colors' },
        { icon: <Type className="w-5 h-5" />, label: 'Text' },
    ];

    const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
    const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            {/* Toolbar */}
            <div className="h-16 border-b border-white/5 flex items-center justify-between px-4 bg-dark/50 backdrop-blur-sm">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="sm" icon={<ArrowLeft className="w-4 h-4" />}>Back</Button>
                    <div className="h-6 w-px bg-white/10" />
                    <h2 className="font-medium">Q4 Marketing Strategy</h2>
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full">Saved</span>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex bg-white/5 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('old')}
                            className={cn("px-3 py-1.5 rounded-md text-sm transition-colors", viewMode === 'old' ? "bg-white/10 text-white" : "text-white/50 hover:text-white")}
                        >
                            Original
                        </button>
                        <button
                            onClick={() => setViewMode('split')}
                            className={cn("px-3 py-1.5 rounded-md text-sm transition-colors", viewMode === 'split' ? "bg-white/10 text-white" : "text-white/50 hover:text-white")}
                        >
                            Split View
                        </button>
                        <button
                            onClick={() => setViewMode('new')}
                            className={cn("px-3 py-1.5 rounded-md text-sm transition-colors", viewMode === 'new' ? "bg-white/10 text-white" : "text-white/50 hover:text-white")}
                        >
                            Final Result
                        </button>
                    </div>
                </div>

                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="sm" icon={<Share2 className="w-4 h-4" />}>Share</Button>
                    <Button variant="primary" size="sm" icon={<Download className="w-4 h-4" />}>Export</Button>
                    <Button variant="3d" size="sm" icon={<Play className="w-4 h-4" />}>Present</Button>
                </div>
            </div>

            <div className="flex-1 flex overflow-hidden">
                {/* Left Sidebar - Tools */}
                <div className="w-16 border-r border-white/5 flex flex-col items-center py-4 gap-4 bg-dark/30">
                    {tools.map((tool, idx) => (
                        <button
                            key={idx}
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors tooltip-trigger"
                            title={tool.label}
                        >
                            {tool.icon}
                        </button>
                    ))}
                </div>

                {/* Main Canvas */}
                <div className="flex-1 relative bg-dark-lighter/30 flex flex-col">
                    {/* Slide View */}
                    <div className="flex-1 flex items-center justify-center p-8 relative">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentSlide}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                                className="w-full max-w-5xl aspect-video relative shadow-2xl"
                            >
                                {viewMode === 'split' ? (
                                    <div className="absolute inset-0 flex rounded-xl overflow-hidden border border-white/10">
                                        {/* Left: Old */}
                                        <div className="w-1/2 bg-white text-black p-8 relative">
                                            <div className="absolute top-4 left-4 bg-black/10 px-2 py-1 rounded text-xs font-bold uppercase">Original</div>
                                            <h2 className="text-3xl font-serif font-bold mb-6">{slides[currentSlide].title}</h2>
                                            <div className="space-y-4 font-serif text-lg text-gray-600">
                                                <p>{slides[currentSlide].oldContent}</p>
                                                <ul className="list-disc pl-5">
                                                    <li>Point 1</li>
                                                    <li>Point 2</li>
                                                    <li>Point 3</li>
                                                </ul>
                                            </div>
                                        </div>

                                        {/* Right: New */}
                                        <div className="w-1/2 bg-gradient-to-br from-dark-lighter to-dark text-white p-8 relative border-l border-primary/50">
                                            <div className="absolute top-4 right-4 bg-primary px-2 py-1 rounded text-xs font-bold uppercase">Learnova AI</div>
                                            <div className="h-full flex flex-col justify-center">
                                                <h2 className="text-4xl font-bold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
                                                    {slides[currentSlide].title}
                                                </h2>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div className="h-32 rounded-lg bg-white/5 border border-white/10 animate-pulse" />
                                                    <div className="h-32 rounded-lg bg-white/5 border border-white/10 animate-pulse delay-100" />
                                                </div>
                                            </div>
                                        </div>

                                        {/* Split Handle */}
                                        <div className="absolute inset-y-0 left-1/2 w-1 bg-primary cursor-col-resize flex items-center justify-center -ml-0.5 z-10">
                                            <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shadow-lg">
                                                <div className="flex gap-0.5">
                                                    <div className="w-0.5 h-3 bg-white" />
                                                    <div className="w-0.5 h-3 bg-white" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ) : viewMode === 'new' ? (
                                    <div className="w-full h-full bg-gradient-to-br from-dark-lighter to-dark text-white p-12 rounded-xl border border-white/10 relative overflow-hidden">
                                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
                                        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -ml-32 -mb-32" />

                                        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center">
                                            <h2 className="text-5xl font-bold mb-8">{slides[currentSlide].title}</h2>
                                            <div className="w-full max-w-2xl h-64 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-center">
                                                <span className="text-white/30">3D Visualization Placeholder</span>
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="w-full h-full bg-white text-black p-12 rounded-xl border border-white/10">
                                        <h2 className="text-4xl font-serif font-bold mb-8">{slides[currentSlide].title}</h2>
                                        <p className="text-xl font-serif text-gray-600">{slides[currentSlide].oldContent}</p>
                                    </div>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation Controls */}
                        <button
                            onClick={prevSlide}
                            className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
                        >
                            <ChevronLeft className="w-6 h-6" />
                        </button>
                        <button
                            onClick={nextSlide}
                            className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors backdrop-blur-sm"
                        >
                            <ChevronRight className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Bottom Slide Strip */}
                    <div className="h-32 border-t border-white/5 bg-dark/30 p-4 flex gap-4 overflow-x-auto">
                        {slides.map((slide, idx) => (
                            <button
                                key={slide.id}
                                onClick={() => setCurrentSlide(idx)}
                                className={cn(
                                    "flex-shrink-0 w-40 h-full rounded-lg border transition-all duration-200 relative overflow-hidden group",
                                    currentSlide === idx ? "border-primary ring-2 ring-primary/20" : "border-white/10 hover:border-white/30"
                                )}
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-dark-lighter to-dark p-2">
                                    <div className="w-full h-full bg-white/5 rounded flex items-center justify-center text-[10px] text-white/30">
                                        Slide {slide.id}
                                    </div>
                                </div>
                                <div className="absolute bottom-0 inset-x-0 bg-black/50 p-1 text-xs text-center truncate backdrop-blur-sm">
                                    {slide.title}
                                </div>
                            </button>
                        ))}
                        <button className="flex-shrink-0 w-40 h-full rounded-lg border border-white/10 border-dashed hover:border-primary/50 hover:bg-white/5 flex flex-col items-center justify-center gap-2 transition-all text-white/40 hover:text-primary">
                            <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center">
                                <Layout className="w-4 h-4" />
                            </div>
                            <span className="text-xs">Add Slide</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Editor;
