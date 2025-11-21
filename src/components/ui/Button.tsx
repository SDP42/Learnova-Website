import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | '3d';
    size?: 'sm' | 'md' | 'lg';
    isLoading?: boolean;
    icon?: React.ReactNode;
    children?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', isLoading, icon, children, ...props }, ref) => {

        const variants = {
            primary: 'bg-primary hover:bg-primary-hover text-white shadow-lg shadow-primary/30',
            secondary: 'bg-secondary hover:bg-secondary/80 text-white shadow-lg shadow-secondary/30',
            outline: 'border-2 border-primary text-primary hover:bg-primary/10',
            ghost: 'text-white/70 hover:text-white hover:bg-white/5',
            '3d': 'bg-gradient-to-r from-primary to-secondary text-white shadow-[0_4px_0_rgb(31,30,61)] hover:shadow-[0_2px_0_rgb(31,30,61)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px] transition-all',
        };

        const sizes = {
            sm: 'h-9 px-4 text-sm',
            md: 'h-11 px-6 text-base',
            lg: 'h-14 px-8 text-lg',
        };

        return (
            <motion.button
                ref={ref}
                whileTap={variant !== '3d' ? { scale: 0.98 } : undefined}
                className={cn(
                    'relative inline-flex items-center justify-center rounded-xl font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary disabled:pointer-events-none disabled:opacity-50',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            >
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {!isLoading && icon && <span className="mr-2">{icon}</span>}
                {children}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';

export { Button };
