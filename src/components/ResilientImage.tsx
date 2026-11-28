import { useState } from 'react';
import { Package } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  priority = false,
  fallbackTitle,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F3F2EE] to-[#E6E3DA] p-6 text-center select-none"
        role="img"
        aria-label={alt}
      >
        <div className="w-12 h-12 rounded-full bg-[#E8E5DC] flex items-center justify-center text-[#1B5E3A] mb-3">
          <Package className="w-6 h-6" aria-hidden="true" />
        </div>
        <span className="text-sm font-medium text-[#44403C] line-clamp-2 max-w-[14rem]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full overflow-hidden bg-[#F3F2EE]">
      {!isLoaded && (
        <div
          className="absolute inset-0 bg-[#ECEAE2] animate-pulse"
          aria-hidden="true"
        />
      )}
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`${className} transition-opacity duration-300 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}
