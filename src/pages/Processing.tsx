import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Brain, Scan, Palette, Sparkles, CheckCircle2, FileOutput } from 'lucide-react';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { cn } from '../utils/cn';

const Processing = () => {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [progress, setProgress] = useState(0);

    const steps = [
        { id: 0, label: 'Extracting Content', icon: <Scan className="w-6 h-6" />, duration: 2000 },
        { id: 1, label: 'Analyzing Structure', icon: <Brain className="w-6 h-6" />, duration: 2500 },
        { id: 2, label: 'Generating Designs', icon: <Palette className="w-6 h-6" />, duration: 3000 },
        { id: 3, label: 'Enhancing Visuals', icon: <Sparkles className="w-6 h-6" />, duration: 2500 },
        { id: 4, label: 'Finalizing Deck', icon: <FileOutput className="w-6 h-6" />, duration: 1500 },
    ];

    useEffect(() => {
        let stepIndex = 0;
        let accumulatedTime = 0;

        const runSteps = async () => {
            for (const step of steps) {
                setCurrentStep(step.id);
                await new Promise(resolve => setTimeout(resolve, step.duration));
                stepIndex++;
            }
            navigate('/editor');
        };

        runSteps();

        // Progress bar simulation
        const totalDuration = steps.reduce((acc, step) => acc + step.duration, 0);
        const interval = setInterval(() => {
            accumulatedTime += 100;
            const newProgress = Math.min((accumulatedTime / totalDuration) * 100, 100);
            setProgress(newProgress);
            if (newProgress >= 100) clearInterval(interval);
        }, 100);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center max-w-4xl mx-auto">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold mb-2">AI Transformation in Progress</h1>
                <p className="text-white/50">Please wait while we redesign your presentation...</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 w-full items-center">
                {/* Visual Animation Area */}
                <div className="relative h-80 flex items-center justify-center">
                    <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl animate-pulse-slow" />

                    {/* Central 3D Object Placeholder */}
                    <div className="relative w-48 h-48 perspective-1000">
                        <motion.div
                            animate={{
                                rotateX: [0, 360],
                                rotateY: [0, 360],
                                scale: [1, 1.1, 1]
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="w-full h-full relative preserve-3d"
                        >
                            <div className="absolute inset-0 border-2 border-primary/30 rounded-xl bg-primary/10 backdrop-blur-sm" style={{ transform: 'translateZ(40px)' }} />
                            <div className="absolute inset-0 border-2 border-secondary/30 rounded-xl bg-secondary/10 backdrop-blur-sm" style={{ transform: 'rotateY(90deg) translateZ(40px)' }} />
                            <div className="absolute inset-0 border-2 border-accent-purple/30 rounded-xl bg-accent-purple/10 backdrop-blur-sm" style={{ transform: 'rotateX(90deg) translateZ(40px)' }} />

                            {/* Inner Core */}
                            <div className="absolute inset-0 m-12 bg-white/20 rounded-full blur-md animate-pulse" style={{ transform: 'translateZ(0)' }} />
                        </motion.div>
                    </div>

                    {/* Orbiting Particles */}
                    {[...Array(3)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-full h-full border border-white/5 rounded-full"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10 + i * 5, repeat: Infinity, ease: "linear", delay: i * 2 }}
                        >
                            <div className="absolute top-0 left-1/2 w-3 h-3 bg-primary rounded-full shadow-[0_0_10px_rgba(108,99,255,0.8)]" />
                        </motion.div>
                    ))}
                </div>

                {/* Steps List */}
                <div className="space-y-6">
                    {steps.map((step) => {
                        const isActive = currentStep === step.id;
                        const isCompleted = currentStep > step.id;

                        return (
                            <motion.div
                                key={step.id}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: step.id * 0.1 }}
                            >
                                <Card
                                    className={cn(
                                        "p-4 flex items-center gap-4 transition-all duration-300",
                                        isActive ? "border-primary bg-primary/10 scale-105" :
                                            isCompleted ? "border-green-500/30 bg-green-500/5" : "opacity-50"
                                    )}
                                    hoverEffect={false}
                                >
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                                        isActive ? "bg-primary text-white" :
                                            isCompleted ? "bg-green-500 text-white" : "bg-white/10 text-white/40"
                                    )}>
                                        {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.icon}
                                    </div>

                                    <div className="flex-1">
                                        <h3 className={cn("font-medium", isActive && "text-primary", isCompleted && "text-green-400")}>
                                            {step.label}
                                        </h3>
                                        {isActive && (
                                            <div className="mt-2 h-1 w-full bg-white/10 rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: "100%" }}
                                                    transition={{ duration: step.duration / 1000, ease: "linear" }}
                                                    className="h-full bg-primary"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <div className="w-full max-w-md mt-12">
                <ProgressBar progress={progress} variant="gradient" showLabel />
            </div>
        </div>
    );
};

export default Processing;
