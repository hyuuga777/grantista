import { useState } from 'react';
import { Coffee } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  isLogo?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  fallbackLabel,
  isLogo = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    if (isLogo) {
      return (
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-tertiary text-on-tertiary shrink-0"
          aria-hidden="true"
        >
          <Coffee className="h-5 w-5" strokeWidth={1.75} />
        </span>
      );
    }

    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-gutter-sm bg-gradient-to-br from-surface-container-low via-surface-container to-surface-container-lowest text-on-surface-variant px-gutter-lg text-center ${className}`}
      >
        <Coffee className="h-8 w-8 text-secondary opacity-70" strokeWidth={1.5} aria-hidden="true" />
        {fallbackLabel && (
          <span className="font-display text-title-md text-on-surface-variant">
            {fallbackLabel}
          </span>
        )}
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
