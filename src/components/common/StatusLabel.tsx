import React from 'react';
import { CheckCircle2, Clock, Truck, XCircle } from 'lucide-react';

interface StatusLabelProps {
  tone: 'success' | 'warning' | 'neutral' | 'danger';
  label: string;
}

export const StatusLabel: React.FC<StatusLabelProps> = ({ tone, label }) => {
  const toneMap = {
    success: {
      text: 'text-[#4ADE80]',
      Icon: CheckCircle2,
    },
    warning: {
      text: 'text-[#FBBF24]',
      Icon: Clock,
    },
    neutral: {
      text: 'text-[#93C5FD]',
      Icon: Truck,
    },
    danger: {
      text: 'text-[#F87171]',
      Icon: XCircle,
    },
  }[tone];

  const Icon = toneMap.Icon;

  return (
    <span className={`inline-flex items-center gap-1.5 text-sm font-medium ${toneMap.text}`}>
      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
