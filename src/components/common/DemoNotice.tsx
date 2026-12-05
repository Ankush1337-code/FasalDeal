import React from 'react';
import { Info } from 'lucide-react';

interface DemoNoticeProps {
  title: string;
  body: string;
  className?: string;
}

export const DemoNotice: React.FC<DemoNoticeProps> = ({
  title,
  body,
  className = '',
}) => {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-xl border border-[#22C55E]/25 bg-[#111914] px-4 py-3.5 text-sm text-[#D1DBD4] ${className}`}
    >
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#22C55E]" aria-hidden="true" />
      <div className="space-y-0.5">
        <p className="font-semibold text-[#F4F7F5]">{title}</p>
        <p className="leading-relaxed text-[#A8B6AD]">{body}</p>
      </div>
    </div>
  );
};
