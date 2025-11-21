import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, Lock, ArrowRight, Github, Chrome } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card } from '../../components/ui/Card';

const Login = () => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            navigate('/dashboard');
        }, 1500);
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center px-4 relative">
            {/* Floating Background Elements */}
            <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 8, repeat: Infinity }}
                className="absolute top-20 left-20 w-20 h-20 bg-primary/20 rounded-xl blur-xl hidden lg:block"
            />
            <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 7, repeat: Infinity, delay: 1 }}
                className="absolute bottom-20 right-20 w-32 h-32 bg-secondary/20 rounded-full blur-xl hidden lg:block"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md"
            >
                <Card className="p-8 glass-card border-white/10">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2">Welcome Back</h1>
                        <p className="text-white/50">Sign in to continue your presentation makeover</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Email Address"
                            type="email"
                            placeholder="you@example.com"
                            icon={<Mail className="w-4 h-4" />}
                            required
                        />

                        <div className="space-y-2">
                            <Input
                                label="Password"
                                type="password"
                                placeholder="••••••••"
                                icon={<Lock className="w-4 h-4" />}
                                required
                            />
                            <div className="flex justify-end">
                                <Link to="/forgot-password" className="text-xs text-primary hover:text-primary-hover">
                                    Forgot password?
                                </Link>
                            </div>
                        </div>

                        <Button
                            type="submit"
                            variant="3d"
                            className="w-full"
                            isLoading={isLoading}
                            icon={<ArrowRight className="w-4 h-4" />}
                        >
                            Sign In
                        </Button>
                    </form>

                    <div className="mt-8">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-white/10"></div>
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-dark-card px-2 text-white/40">Or continue with</span>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-4">
                            <Button variant="outline" className="w-full" icon={<Chrome className="w-4 h-4" />}>
                                Google
                            </Button>
                            <Button variant="outline" className="w-full" icon={<Github className="w-4 h-4" />}>
                                GitHub
                            </Button>
                        </div>
                    </div>

                    <p className="mt-8 text-center text-sm text-white/50">
                        Don't have an account?{' '}
                        <Link to="/signup" className="font-medium text-primary hover:text-primary-hover transition-colors">
                            Sign up
                        </Link>
                    </p>
                </Card>
            </motion.div>
        </div>
    );
};

export default Login;
