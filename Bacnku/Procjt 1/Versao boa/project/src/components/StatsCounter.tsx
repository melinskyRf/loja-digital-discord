import React, { useState, useEffect } from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface StatsCounterProps {
  end: number;
  suffix?: string;
  label: string;
  icon: LucideIcon;
  duration?: number;
}

const StatsCounter: React.FC<StatsCounterProps> = ({ 
  end, 
  suffix = '', 
  label, 
  icon: Icon,
  duration = 2000 
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    const element = document.getElementById(`counter-${label}`);
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, [label]);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      const easeOutCubic = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(end * easeOutCubic));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, end, duration]);

  return (
    <div id={`counter-${label}`} className="text-center">
      <div className="w-16 h-16 bg-gradient-to-r from-primary to-accent rounded-full flex items-center justify-center mx-auto mb-4 animate-glow">
        <Icon className="w-8 h-8 text-white" />
      </div>
      <div className="text-3xl font-bold text-text mb-2">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-text-secondary text-sm">
        {label}
      </div>
    </div>
  );
};

export default StatsCounter;