import { Search, PlayCircle, Book, MessageCircle, ChevronDown } from 'lucide-react';
import { Card } from '../components/ui/Card';

const Help = () => {
    const tutorials = [
        { id: 1, title: 'Getting Started with Learnova', duration: '3:45', thumbnail: 'bg-primary/20' },
        { id: 2, title: 'Advanced AI Features', duration: '5:20', thumbnail: 'bg-accent-purple/20' },
        { id: 3, title: 'Exporting & Sharing', duration: '2:15', thumbnail: 'bg-accent-cyan/20' },
    ];

    const faqs = [
        { question: 'How does the AI redesign work?', answer: 'Our AI analyzes your slide content, understands the context, and automatically applies professional design principles, layouts, and visuals to enhance your presentation.' },
        { question: 'Can I export to PowerPoint?', answer: 'Yes! You can export your finalized presentations directly to .pptx format, as well as PDF.' },
        { question: 'Is my data secure?', answer: 'Absolutely. We use enterprise-grade encryption and your files are never shared with third parties.' },
    ];

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center space-y-4">
                <h1 className="text-4xl font-bold">How can we help?</h1>
                <div className="max-w-xl mx-auto relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
                    <input
                        type="text"
                        placeholder="Search for help articles..."
                        className="w-full h-12 bg-white/5 border border-white/10 rounded-2xl pl-12 pr-4 text-white placeholder:text-white/30 focus:outline-none focus:border-primary/50 transition-all"
                    />
                </div>
            </div>

            {/* Quick Links */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="p-6 flex flex-col items-center text-center gap-4 hover:bg-white/5 cursor-pointer group">
                    <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                        <PlayCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold mb-1">Video Tutorials</h3>
                        <p className="text-sm text-white/50">Watch step-by-step guides</p>
                    </div>
                </Card>
                <Card className="p-6 flex flex-col items-center text-center gap-4 hover:bg-white/5 cursor-pointer group">
                    <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple group-hover:scale-110 transition-transform">
                        <Book className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold mb-1">Documentation</h3>
                        <p className="text-sm text-white/50">Read detailed articles</p>
                    </div>
                </Card>
                <Card className="p-6 flex flex-col items-center text-center gap-4 hover:bg-white/5 cursor-pointer group">
                    <div className="w-12 h-12 rounded-full bg-accent-cyan/20 flex items-center justify-center text-accent-cyan group-hover:scale-110 transition-transform">
                        <MessageCircle className="w-6 h-6" />
                    </div>
                    <div>
                        <h3 className="font-bold mb-1">Contact Support</h3>
                        <p className="text-sm text-white/50">Get help from our team</p>
                    </div>
                </Card>
            </div>

            {/* Video Tutorials */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold">Popular Tutorials</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {tutorials.map((tutorial) => (
                        <div key={tutorial.id} className="group cursor-pointer">
                            <div className={`aspect-video rounded-xl ${tutorial.thumbnail} mb-3 relative overflow-hidden`}>
                                <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform">
                                        <PlayCircle className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                                <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/60 rounded text-xs font-bold">
                                    {tutorial.duration}
                                </span>
                            </div>
                            <h3 className="font-medium group-hover:text-primary transition-colors">{tutorial.title}</h3>
                        </div>
                    ))}
                </div>
            </div>

            {/* FAQs */}
            <div className="space-y-6">
                <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, idx) => (
                        <Card key={idx} className="p-0 overflow-hidden">
                            <details className="group">
                                <summary className="flex items-center justify-between p-6 cursor-pointer list-none">
                                    <span className="font-medium">{faq.question}</span>
                                    <ChevronDown className="w-5 h-5 text-white/40 group-open:rotate-180 transition-transform" />
                                </summary>
                                <div className="px-6 pb-6 text-white/60 border-t border-white/5 pt-4">
                                    {faq.answer}
                                </div>
                            </details>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Help;
