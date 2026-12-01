import React, { useState } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps {
  src?: string;
  alt: string;
  title: string;
  className?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  title,
  className = '',
}) => {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#090D0E] via-[#111D1F] to-[#115E59] text-white p-6 ${className}`}
      >
        <div className="w-12 h-12 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center mb-3">
          <Layers className="w-6 h-6 text-[#2DD4BF]" aria-hidden="true" />
        </div>
        <span className="font-display text-sm font-semibold text-center text-stone-200 max-w-xs">
          {title}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
