
import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, type HTMLMotionProps } from 'framer-motion';
import { cn } from '../../utils/cn';

interface CardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    hoverEffect?: boolean;
    tiltEffect?: boolean;
    glass?: boolean;
}

const Card = ({
    children,
    className,
    hoverEffect = true,
    tiltEffect = false,
    glass = true,
    ...props
}: CardProps) => {

    if (tiltEffect) {
        return <TiltCard className={className} glass={glass} {...props}>{children}</TiltCard>;
    }

    return (
        <motion.div
            className={cn(
                "rounded-2xl p-6 transition-all duration-300",
                glass ? "glass-card" : "bg-dark-lighter border border-white/5",
                hoverEffect && "hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10",
                className
            )}
            {...props}
        >
            {children}
        </motion.div>
    );
};

const TiltCard = ({ children, className, glass, ...props }: CardProps) => {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;

        const rect = ref.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateY,
                rotateX,
                transformStyle: "preserve-3d",
            }}
            className={cn(
                "relative rounded-2xl transition-all duration-200 ease-out",
                glass ? "glass-card" : "bg-dark-lighter border border-white/5",
                className
            )}
            {...props}
        >
            <div style={{ transform: "translateZ(50px)" }}>
                {children}
            </div>
        </motion.div>
    );
};

export { Card };
