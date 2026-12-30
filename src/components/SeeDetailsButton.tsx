import React from 'react';
import { ArrowRight } from 'lucide-react';

interface SeeDetailsButtonProps {
  label?: string;
  onClick: () => void;
  className?: string;
}

export const SeeDetailsButton: React.FC<SeeDetailsButtonProps> = ({
  label = 'See Details',
  onClick,
  className = '',
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`group inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[#d9823c]/50 bg-[#14110e]/90 px-4 py-2 text-xs font-bold tracking-wide text-[#fb923c] whitespace-nowrap transition-all duration-200 hover:-translate-y-0.5 hover:border-[#f97316] hover:bg-[#f97316] hover:text-[#140b05] hover:shadow-[0_10px_24px_-10px_rgba(249,115,22,0.65)] focus:ring-2 focus:ring-[#f97316] focus:outline-none ${className}`}
  >
    <span>{label}</span>
    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
  </button>
);
