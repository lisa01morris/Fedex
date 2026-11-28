import React from 'react';
import { ShipmentStatus } from '../types';

interface StatusBadgeProps {
  status: ShipmentStatus | string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function getStatusStyle(status: string) {
  const normalized = (status || '').toLowerCase().trim();
  
  if (normalized.includes('delivered')) {
    return {
      bg: 'bg-emerald-50 dark:bg-emerald-950/60',
      text: 'text-emerald-700 dark:text-emerald-300',
      border: 'border-emerald-300 dark:border-emerald-800',
      dot: 'bg-emerald-500',
      category: 'Delivered (Green)'
    };
  }
  
  if (normalized.includes('out for delivery') || normalized.includes('out_for_delivery')) {
    return {
      bg: 'bg-orange-50 dark:bg-orange-950/60',
      text: 'text-[#FF6200] dark:text-orange-400',
      border: 'border-orange-200 dark:border-orange-800',
      dot: 'bg-[#FF6200]',
      category: 'Out for Delivery (Orange)'
    };
  }

  if (normalized.includes('in transit') || normalized.includes('distribution center') || normalized.includes('transit')) {
    return {
      bg: 'bg-purple-50 dark:bg-purple-950/60',
      text: 'text-[#4D148C] dark:text-purple-300',
      border: 'border-purple-200 dark:border-purple-800',
      dot: 'bg-[#4D148C] dark:bg-purple-400',
      category: 'In Transit (Purple)'
    };
  }

  if (normalized.includes('delayed') || normalized.includes('exception') || normalized.includes('failed')) {
    return {
      bg: 'bg-rose-50 dark:bg-rose-950/60',
      text: 'text-rose-700 dark:text-rose-300',
      border: 'border-rose-300 dark:border-rose-800',
      dot: 'bg-rose-500',
      category: 'Delayed (Red)'
    };
  }

  if (normalized.includes('processing') || normalized.includes('package received') || normalized.includes('received')) {
    return {
      bg: 'bg-blue-50 dark:bg-blue-950/60',
      text: 'text-blue-700 dark:text-blue-300',
      border: 'border-blue-300 dark:border-blue-800',
      dot: 'bg-blue-500',
      category: 'Processing (Blue)'
    };
  }

  // Default / Created -> Gray
  return {
    bg: 'bg-slate-100 dark:bg-slate-800',
    text: 'text-slate-700 dark:text-slate-300',
    border: 'border-slate-300 dark:border-slate-700',
    dot: 'bg-slate-400',
    category: 'Created (Gray)'
  };
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  size = 'md',
  className = '',
}) => {
  const style = getStatusStyle(status);

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 space-x-1 font-bold',
    md: 'text-xs px-2.5 py-1 space-x-1.5 font-bold',
    lg: 'text-sm px-3.5 py-1.5 space-x-2 font-black tracking-wide',
  }[size];

  return (
    <span
      className={`inline-flex items-center rounded-full border shadow-2xs whitespace-nowrap transition-colors ${style.bg} ${style.text} ${style.border} ${sizeClasses} ${className}`}
    >
      <span className={`inline-block rounded-full shrink-0 ${size === 'sm' ? 'w-1.5 h-1.5' : 'w-2 h-2'} ${style.dot}`} />
      <span>{status}</span>
    </span>
  );
};
