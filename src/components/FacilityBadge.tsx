import React from 'react';
import { getFacilityInfo, FacilityType } from '../lib/facilityData';
import { Plane, Warehouse, Boxes, Building2, MapPin } from 'lucide-react';

interface FacilityBadgeProps {
  facilityName: string;
  showTypeLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
  darkMode?: boolean;
  className?: string;
}

export const FacilityIcon: React.FC<{ type: FacilityType; className?: string }> = ({ type, className = 'w-4 h-4' }) => {
  switch (type) {
    case 'airport':
      return <Plane className={`${className} text-[#FF6200]`} />;
    case 'warehouse':
      return <Warehouse className={`${className} text-amber-500`} />;
    case 'sorting':
      return <Boxes className={`${className} text-[#4D148C] dark:text-purple-400`} />;
    default:
      return <Building2 className={`${className} text-[#4D148C]`} />;
  }
};

export const FacilityBadge: React.FC<FacilityBadgeProps> = ({
  facilityName,
  showTypeLabel = false,
  size = 'md',
  darkMode = false,
  className = ''
}) => {
  const info = getFacilityInfo(facilityName);

  const getStyleForType = (type: FacilityType) => {
    switch (type) {
      case 'airport':
        return darkMode
          ? 'bg-orange-950/40 text-orange-300 border-orange-800/60'
          : 'bg-orange-50 text-[#FF6200] border-orange-200';
      case 'warehouse':
        return darkMode
          ? 'bg-amber-950/40 text-amber-300 border-amber-800/60'
          : 'bg-amber-50 text-amber-800 border-amber-200';
      case 'sorting':
        return darkMode
          ? 'bg-purple-950/40 text-purple-300 border-purple-800/60'
          : 'bg-purple-50 text-[#4D148C] border-purple-200';
      default:
        return darkMode
          ? 'bg-slate-800 text-slate-300 border-slate-700'
          : 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4'
  };

  const textSizes = {
    sm: 'text-[11px] py-0.5 px-2 gap-1.5',
    md: 'text-xs py-1 px-2.5 gap-2',
    lg: 'text-sm py-1.5 px-3.5 gap-2.5'
  };

  return (
    <div className={`inline-flex items-center rounded-lg border font-bold shadow-xs ${getStyleForType(info.type)} ${textSizes[size]} ${className}`}>
      <FacilityIcon type={info.type} className={iconSizes[size]} />
      <span className="truncate">{facilityName}</span>
      {showTypeLabel && (
        <span className="text-[10px] font-extrabold uppercase tracking-wider opacity-75 border-l pl-2 border-current ml-0.5">
          {info.type === 'airport' ? 'Airport Hub' : info.type === 'warehouse' ? 'Freight Terminal' : 'Sorting Hub'}
        </span>
      )}
    </div>
  );
};
