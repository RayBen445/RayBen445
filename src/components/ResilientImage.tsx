import { useState, type ReactNode } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}

export function ResilientImage({ src, alt, className = '', fallback }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return <>{fallback}</>;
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
