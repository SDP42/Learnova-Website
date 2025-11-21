import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Zap, Layout, Share2, CheckCircle2, Upload, Wand2 } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';

const LandingPage = () => {
    return (
        <div className="space-y-32 pb-20">
            {/* Hero Section */}
            <section className="relative pt-20 lg:pt-32">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                        {/* Text Content */}
                        <div className="flex-1 space-y-8 text-center lg:text-left z-10">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <h1 className="text-5xl lg:text-7xl font-bold tracking-tight leading-tight">
                                    Transform Boring Slides into <br />
                                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent-purple to-accent-cyan animate-gradient-x">
                                        Masterpieces
                                    </span>
                                </h1>
                            </motion.div>

                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                                className="text-xl text-white/60 max-w-2xl mx-auto lg:mx-0"
                            >
                                AI-powered presentation makeover system. Upload your old PPT and watch Learnova redesign it into a modern, professional deck in seconds.
                            </motion.p>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 }}
                                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
                            >
                                <Link to="/upload">
                                    <Button variant="3d" size="lg" icon={<Upload className="w-5 h-5" />}>
                                        Upload Presentation
                                    </Button>
                                </Link>
                                <Link to="/demo">
                                    <Button variant="outline" size="lg" icon={<Zap className="w-5 h-5" />}>
                                        Try Live Demo
                                    </Button>
                                </Link>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="pt-8 flex items-center justify-center lg:justify-start gap-8 text-sm text-white/40"
                            >
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-primary" />
                                    <span>No credit card required</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <CheckCircle2 className="w-4 h-4 text-primary" />
                                    <span>Free for students</span>
                                </div>
                            </motion.div>
                        </div>

                        {/* 3D Visuals */}
                        <div className="flex-1 w-full max-w-xl lg:max-w-none relative perspective-1000">
                            {/* Floating Elements */}
                            <motion.div
                                animate={{ y: [0, -20, 0] }}
                                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                                className="relative z-10"
                            >
                                {/* "New" Slide Card */}
                                <Card
                                    tiltEffect
                                    className="w-full aspect-video bg-gradient-to-br from-dark-lighter to-dark border-primary/20 shadow-2xl shadow-primary/20 relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-hero-glow opacity-20 blur-3xl group-hover:opacity-30 transition-opacity" />

                                    <div className="relative h-full flex flex-col p-6">
                                        <div className="flex items-center justify-between mb-8">
                                            <div className="w-1/3 h-2 rounded-full bg-white/10" />
                                            <div className="flex gap-2">
                                                <div className="w-2 h-2 rounded-full bg-red-500/50" />
                                                <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                                                <div className="w-2 h-2 rounded-full bg-green-500/50" />
                                            </div>
                                        </div>

                                        <div className="flex-1 flex gap-6">
                                            <div className="w-1/2 space-y-4">
                                                <div className="h-8 w-3/4 rounded-lg bg-gradient-to-r from-primary/50 to-accent-purple/50" />
                                                <div className="space-y-2">
                                                    <div className="h-2 w-full rounded-full bg-white/10" />
                                                    <div className="h-2 w-5/6 rounded-full bg-white/10" />
                                                    <div className="h-2 w-4/6 rounded-full bg-white/10" />
                                                </div>
                                                <Button size="sm" variant="primary" className="mt-4">Learn More</Button>
                                            </div>
                                            <div className="w-1/2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
                                                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-accent-cyan to-primary blur-xl opacity-50" />
                                                <Wand2 className="w-8 h-8 text-white/50 relative z-10" />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Badge */}
                                    <div className="absolute top-4 right-4 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg shadow-primary/50">
                                        AFTER
                                    </div>
                                </Card>
                            </motion.div>

                            {/* "Old" Slide Card (Behind) */}
                            <motion.div
                                initial={{ scale: 0.9, x: 40, y: 40, opacity: 0.5, rotate: -5 }}
                                animate={{ scale: 0.9, x: 40, y: 40, opacity: 0.5, rotate: -5 }}
                                className="absolute inset-0 -z-10"
                            >
                                <div className="w-full aspect-video bg-white text-black p-8 rounded-lg shadow-xl opacity-30 grayscale">
                                    <h2 className="text-2xl font-serif mb-4">Introduction</h2>
                                    <ul className="list-disc pl-5 space-y-2 font-serif">
                                        <li>Bullet point one</li>
                                        <li>Bullet point two</li>
                                        <li>Bullet point three</li>
                                    </ul>
                                    <div className="absolute top-4 right-4 bg-black/50 text-white text-xs font-bold px-3 py-1 rounded-full">
                                        BEFORE
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl lg:text-5xl font-bold mb-4">How Learnova Works</h2>
                    <p className="text-white/60">Three simple steps to transform your presentations</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {[
                        {
                            icon: <Upload className="w-8 h-8 text-accent-cyan" />,
                            title: "Upload File",
                            desc: "Drag & drop your PPT, PDF, or DOCX file. We support all major formats."
                        },
                        {
                            icon: <Wand2 className="w-8 h-8 text-accent-purple" />,
                            title: "AI Analysis",
                            desc: "Our AI analyzes your content, structure, and key points to understand context."
                        },
                        {
                            icon: <Layout className="w-8 h-8 text-primary" />,
                            title: "Instant Redesign",
                            desc: "Get a fully designed, modern presentation with 3D visuals and animations."
                        }
                    ].map((feature, idx) => (
                        <Card key={idx} tiltEffect className="text-center p-8 group">
                            <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                            <p className="text-white/60 leading-relaxed">{feature.desc}</p>
                        </Card>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="container mx-auto px-6 pb-20">
                <Card className="bg-gradient-to-r from-primary/20 to-secondary/20 border-primary/20 p-12 text-center relative overflow-hidden">
                    <div className="absolute inset-0 bg-grid-white/5 [mask-image:linear-gradient(to_bottom,transparent,black,transparent)]" />
                    <div className="relative z-10 max-w-2xl mx-auto space-y-8">
                        <h2 className="text-4xl font-bold">Ready to wow your audience?</h2>
                        <p className="text-lg text-white/70">
                            Join thousands of students and professionals who use Learnova to create stunning presentations in minutes.
                        </p>
                        <Link to="/signup">
                            <Button variant="3d" size="lg" className="min-w-[200px]">
                                Get Started for Free
                            </Button>
                        </Link>
                    </div>
                </Card>
            </section>
        </div>
    );
};

export default LandingPage;
