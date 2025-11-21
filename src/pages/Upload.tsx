import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, FileText, X, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { ProgressBar } from '../components/ui/ProgressBar';
import { cn } from '../utils/cn';
import { useProjects } from '../context/ProjectContext';

const UploadPage = () => {
    const navigate = useNavigate();
    const { addProject } = useProjects();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [status, setStatus] = useState<'idle' | 'uploading' | 'completed' | 'error'>('idle');

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => {
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        const droppedFile = e.dataTransfer.files[0];
        if (droppedFile) validateAndSetFile(droppedFile);
    };

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) validateAndSetFile(selectedFile);
    };

    const validateAndSetFile = (file: File) => {
        const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.presentationml.presentation', 'application/vnd.ms-powerpoint'];
        if (validTypes.includes(file.type) || file.name.endsWith('.pptx') || file.name.endsWith('.ppt')) {
            setFile(file);
            setStatus('idle');
        } else {
            setStatus('error');
        }
    };

    const startUpload = () => {
        if (!file) return;
        setStatus('uploading');

        // Simulate upload
        let progress = 0;
        const interval = setInterval(() => {
            progress += 5;
            setUploadProgress(progress);
            if (progress >= 100) {
                clearInterval(interval);
                setStatus('completed');

                // Add to project context
                addProject({
                    title: file.name.replace(/\.[^/.]+$/, ""), // Remove extension
                    slides: Math.floor(Math.random() * 20) + 5, // Simulate slide count
                    status: 'Processing',
                    thumbnail: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
                    size: `${(file.size / 1024 / 1024).toFixed(2)} MB`
                });

                setTimeout(() => {
                    navigate('/processing');
                }, 1000);
            }
        }, 100);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
                <h1 className="text-3xl font-bold">Upload Presentation</h1>
                <p className="text-white/50">Supported formats: PPTX, PPT, PDF (Max 50MB)</p>
            </div>

            <Card className="p-8 min-h-[400px] flex flex-col items-center justify-center relative overflow-hidden">
                <AnimatePresence mode="wait">
                    {!file ? (
                        <motion.div
                            key="dropzone"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className={cn(
                                "w-full h-full min-h-[300px] border-2 border-dashed rounded-2xl flex flex-col items-center justify-center gap-6 transition-all duration-300 cursor-pointer",
                                isDragging
                                    ? "border-primary bg-primary/10 scale-[1.02]"
                                    : "border-white/10 hover:border-primary/50 hover:bg-white/5"
                            )}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                        >
                            <input
                                type="file"
                                ref={fileInputRef}
                                className="hidden"
                                accept=".pptx,.ppt,.pdf"
                                onChange={handleFileSelect}
                            />

                            <div className={cn(
                                "w-20 h-20 rounded-full flex items-center justify-center transition-colors",
                                isDragging ? "bg-primary text-white" : "bg-white/5 text-white/40 group-hover:text-primary"
                            )}>
                                <Upload className="w-10 h-10" />
                            </div>

                            <div className="text-center space-y-1">
                                <p className="text-xl font-medium">Click to upload or drag and drop</p>
                                <p className="text-sm text-white/40">PPTX, PPT or PDF</p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="file-preview"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="w-full max-w-md space-y-8"
                        >
                            <div className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                                <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-medium truncate">{file.name}</p>
                                    <p className="text-xs text-white/40">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                                </div>
                                {status !== 'uploading' && status !== 'completed' && (
                                    <button
                                        onClick={() => setFile(null)}
                                        className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                    >
                                        <X className="w-5 h-5 text-white/60" />
                                    </button>
                                )}
                            </div>

                            {status === 'uploading' && (
                                <div className="space-y-2">
                                    <ProgressBar progress={uploadProgress} variant="gradient" showLabel />
                                    <p className="text-center text-sm text-white/40">Uploading and scanning file...</p>
                                </div>
                            )}

                            {status === 'completed' && (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex flex-col items-center gap-2 text-green-400"
                                >
                                    <CheckCircle2 className="w-8 h-8" />
                                    <p className="font-medium">Upload Complete!</p>
                                </motion.div>
                            )}

                            {status === 'idle' && (
                                <div className="flex gap-4">
                                    <Button variant="ghost" className="flex-1" onClick={() => setFile(null)}>Cancel</Button>
                                    <Button variant="3d" className="flex-1" onClick={startUpload}>Start Processing</Button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>

                {status === 'error' && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute bottom-4 flex items-center gap-2 text-red-400 bg-red-500/10 px-4 py-2 rounded-lg"
                    >
                        <AlertCircle className="w-4 h-4" />
                        <span className="text-sm">Invalid file format. Please upload PPTX or PDF.</span>
                    </motion.div>
                )}
            </Card>
        </div>
    );
};

export default UploadPage;
