import { useState } from 'react';
import { TreePine } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  fallbackTitle,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBE6DF] text-[#44403C] p-6 border border-[#D6CEBE] ${className}`}
      >
        <TreePine className="w-8 h-8 text-[#14532D] mb-3 opacity-80" strokeWidth={1.5} />
        <p className="font-editorial text-base text-center max-w-xs text-[#1C1917]">
          {fallbackTitle || alt}
        </p>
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
}
