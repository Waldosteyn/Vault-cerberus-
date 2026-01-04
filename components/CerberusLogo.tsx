
import React from 'react';

const CerberusLogo: React.FC<{ className?: string }> = ({ className = "w-12 h-12" }) => {
  return (
    <div className={`${className} relative flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_8px_rgba(14,165,233,0.8)]">
        {/* Abstract Three Headed Dog Representation */}
        <path 
          d="M30 40 Q25 20 50 20 Q75 20 70 40" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round"
        />
        <path 
          d="M20 45 Q10 25 35 25 Q60 25 50 45" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round"
        />
        <path 
          d="M50 45 Q40 25 65 25 Q90 25 80 45" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="3" 
          strokeLinecap="round"
        />
        {/* Core body circle */}
        <circle cx="50" cy="55" r="15" fill="currentColor" opacity="0.8" />
        {/* Glowing eyes (three pairs) */}
        <circle cx="35" cy="35" r="1.5" fill="#0ea5e9" />
        <circle cx="45" cy="35" r="1.5" fill="#0ea5e9" />
        
        <circle cx="50" cy="30" r="1.5" fill="#0ea5e9" />
        <circle cx="60" cy="30" r="1.5" fill="#0ea5e9" />
        
        <circle cx="55" cy="35" r="1.5" fill="#0ea5e9" />
        <circle cx="65" cy="35" r="1.5" fill="#0ea5e9" />
        
        {/* Shield outline */}
        <path 
          d="M50 5 L85 20 V50 C85 70 50 90 50 90 C50 90 15 70 15 50 V20 L50 5Z" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2"
        />
      </svg>
    </div>
  );
};

export default CerberusLogo;
