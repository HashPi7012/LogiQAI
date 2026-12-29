import { useState, useMemo, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Clock, DollarSign } from 'lucide-react';
import FadeIn from './FadeIn';

interface ROICalculatorProps {
  onCTA?: () => void;
}

// Animated counter hook
function useCountUp(target: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  const prevTarget = useRef(target);

  useEffect(() => {
    const startValue = prevTarget.current !== target ? count : 0;
    prevTarget.current = target;
    
    const startTime = performance.now();
    
    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentValue = Math.round(startValue + (target - startValue) * eased);
      
      setCount(currentValue);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    requestAnimationFrame(animate);
  }, [target, duration]);

  return count;
}

export default function ROICalculator({ onCTA }: ROICalculatorProps) {
  const [teamSize, setTeamSize] = useState(5);
  const [hoursPerWeek, setHoursPerWeek] = useState(10);
  const [hourlyRate, setHourlyRate] = useState(50);

  const annualSavings = useMemo(() => {
    // Assumption: AI can automate 70% of those manual hours
    const potentialAutoRate = 0.7;
    const weeklySavings = teamSize * hoursPerWeek * hourlyRate * potentialAutoRate;
    return weeklySavings * 52;
  }, [teamSize, hoursPerWeek, hourlyRate]);

  const displaySavings = useCountUp(annualSavings, 800);

  return (
    <section id="roi" className="py-24 px-6 bg-[var(--bg-elevated)]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-12 items-center">
          {/* Left Side: Text */}
          <div className="flex-1">
            <FadeIn direction="left">
              <p className="section-label">Value Proposition</p>
              <h2 className="section-heading mb-6">
                Stop paying for <br />
                <span className="text-gradient">repetition.</span>
              </h2>
              <p className="text-[var(--text-secondary)] text-lg leading-relaxed mb-8 font-light">
                Most companies waste 30-40% of their labor costs on tasks that could be handled by a simple AI system. 
                Use the calculator to estimate your efficiency gap.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-zinc-300">
                  <div className="w-8 h-8 rounded-lg bg-[var(--primary-500)]/10 flex items-center justify-center text-[var(--primary-400)]">
                    <TrendingUp size={18} />
                  </div>
                  <span>Increase throughput without hiring</span>
                </div>
                <div className="flex items-center gap-3 text-zinc-300">
                  <div className="w-8 h-8 rounded-lg bg-[var(--accent-500)]/10 flex items-center justify-center text-[var(--accent-500)]">
                    <Clock size={18} />
                  </div>
                  <span>Recover 10-20 hours per employee, weekly</span>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Side: Calculator Card */}
          <FadeIn direction="right" fullWidth>
            <div className="flex-1 w-full max-w-xl glass-card p-8 md:p-12 relative overflow-hidden">
              {/* Decorative background icon */}
              <div className="absolute top-0 right-0 p-4 opacity-[0.04]">
                <DollarSign size={140} className="text-white" />
              </div>

              <div className="space-y-8 relative z-10">
                {/* Sliders */}
                <div className="space-y-6">
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Team Size</span>
                      <span className="text-[var(--primary-400)] font-bold">{teamSize} Employees</span>
                    </div>
                    <input 
                      type="range" min="1" max="100" value={teamSize} 
                      onChange={(e) => setTeamSize(parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Manual Hours / Person / Week</span>
                      <span className="text-[var(--primary-400)] font-bold">{hoursPerWeek} Hours</span>
                    </div>
                    <input 
                      type="range" min="1" max="40" value={hoursPerWeek} 
                      onChange={(e) => setHoursPerWeek(parseInt(e.target.value))}
                    />
                  </div>

                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[var(--text-secondary)]">Avg. Hourly Rate</span>
                      <span className="text-[var(--primary-400)] font-bold">${hourlyRate}/hr</span>
                    </div>
                    <input 
                      type="range" min="20" max="250" step="5" value={hourlyRate} 
                      onChange={(e) => setHourlyRate(parseInt(e.target.value))}
                    />
                  </div>
                </div>

                {/* Result */}
                <div className="pt-8 border-t border-white/5">
                  <p className="text-center text-[var(--text-muted)] text-sm mb-3 uppercase tracking-widest font-medium">Estimated Annual Potential Savings</p>
                  <div className="flex items-center justify-center gap-2">
                    <DollarSign className="text-[var(--accent-500)] w-8 h-8" />
                    <span className="text-5xl md:text-6xl font-bold text-white tabular-nums">
                      {displaySavings.toLocaleString()}
                    </span>
                  </div>
                </div>

                <button 
                  onClick={onCTA}
                  className="primary-button w-full mt-4 text-center flex items-center justify-center"
                >
                  Secure Your Audit
                </button>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
