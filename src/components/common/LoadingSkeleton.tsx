import React from 'react';

interface LoadingSkeletonProps {
  rows?: number;
  variant?: 'cards' | 'list';
}

export const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({
  rows = 3,
  variant = 'list',
}) => {
  if (variant === 'cards') {
    return (
      <div
        aria-busy="true"
        aria-label="Loading"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {Array.from({ length: rows }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-white/10 bg-[#111513] animate-pulse"
          >
            <div className="aspect-[4/3] w-full bg-[#18201B]" />
            <div className="p-6 space-y-3">
              <div className="h-3 w-1/2 rounded bg-[#1C2620]" />
              <div className="h-5 w-3/4 rounded bg-[#1C2620]" />
              <div className="h-4 w-2/3 rounded bg-[#18201B]" />
              <div className="h-11 w-full rounded-xl bg-[#1C2620] pt-2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      aria-busy="true"
      aria-label="Loading"
      className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#111513] animate-pulse"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div key={i} className="flex items-center justify-between gap-4 p-5">
          <div className="space-y-2 flex-1">
            <div className="h-3 w-1/3 rounded bg-[#1C2620]" />
            <div className="h-5 w-1/2 rounded bg-[#1C2620]" />
          </div>
          <div className="h-10 w-28 rounded-xl bg-[#1C2620]" />
        </div>
      ))}
    </div>
  );
};
