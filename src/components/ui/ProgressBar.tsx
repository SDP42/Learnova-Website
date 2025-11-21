import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

interface ProgressBarProps {
    progress: number;
    className?: string;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'default' | 'gradient';
}

const ProgressBar = ({
    progress,
    className,
    showLabel = false,
    size = 'md',
    variant = 'default'
}: ProgressBarProps) => {

    const heights = {
        sm: 'h-1',
        md: 'h-2',
        lg: 'h-4',
    };

    return (
        <div className={cn("w-full", className)}>
            {showLabel && (
                <div className="flex justify-between mb-1 text-xs font-medium text-white/70">
                    <span>Processing...</span>
                    <span>{Math.round(progress)}%</span>
                </div>
            )}
            <div className={cn("w-full bg-white/10 rounded-full overflow-hidden", heights[size])}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5, ease: "easeOut" }}
                    className={cn(
                        "h-full rounded-full transition-all duration-300",
                        variant === 'gradient'
                            ? "bg-gradient-to-r from-primary via-accent-purple to-accent-cyan"
                            : "bg-primary"
                    )}
                />
            </div>
        </div>
    );
};

export { ProgressBar };
