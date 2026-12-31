import { type ReactNode, useEffect, useState } from 'react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackSrc?: string;
  fallbackNode?: ReactNode;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  onClick?: React.MouseEventHandler<HTMLImageElement>;
}

export function SmartImage({
  src,
  alt,
  className = '',
  fallbackSrc,
  fallbackNode,
  loading = 'eager',
  decoding = 'async',
  referrerPolicy = 'no-referrer',
  onClick,
}: SmartImageProps) {
  const [stage, setStage] = useState<'primary' | 'fallbackSrc' | 'fallbackNode'>('primary');

  useEffect(() => {
    setStage('primary');
  }, [src]);

  if (stage === 'fallbackNode' && fallbackNode) {
    return <>{fallbackNode}</>;
  }

  const activeSrc = stage === 'fallbackSrc' && fallbackSrc ? fallbackSrc : src;

  return (
    <img
      src={activeSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy={referrerPolicy}
      className={className}
      onClick={onClick}
      onError={() => {
        if (stage === 'primary' && fallbackSrc) {
          setStage('fallbackSrc');
        } else if (fallbackNode) {
          setStage('fallbackNode');
        }
      }}
    />
  );
}
