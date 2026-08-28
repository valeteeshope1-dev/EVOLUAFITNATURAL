import React, { useState, useEffect, useRef } from 'react';
import { Image as ImageIcon, RefreshCw } from 'lucide-react';
import { getFastCdnImageUrl } from '../utils/imageOptimizer';

interface SmartImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  fallbackSrc?: string;
  eager?: boolean;
  optimizedWidth?: number;
}

export const SmartImage: React.FC<SmartImageProps> = React.memo(({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackSrc,
  eager = false,
  optimizedWidth = 640,
  ...props
}) => {
  const cleanUrl = getFastCdnImageUrl(src, optimizedWidth) || src;
  const [currentSrc, setCurrentSrc] = useState<string>(cleanUrl);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const targetUrl = getFastCdnImageUrl(src, optimizedWidth) || src;
    setCurrentSrc(targetUrl);
    setHasError(false);

    // If image is already completed in browser memory
    if (imgRef.current && imgRef.current.complete && imgRef.current.naturalWidth > 0) {
      setIsLoaded(true);
    }
  }, [src, optimizedWidth]);

  const handleImageError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasError(false);
    setIsLoaded(false);
    setCurrentSrc(`${src}${src.includes('?') ? '&' : '?'}retry=${Date.now()}`);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${containerClassName}`}>
      {/* ⚠️ Graceful Error Fallback with Retry */}
      {hasError && (
        <div className="absolute inset-0 z-10 bg-slate-900 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
          <ImageIcon className="w-8 h-8 text-emerald-400/60 mb-2" />
          <span className="text-xs text-slate-300 font-medium mb-2">Resultado Real do Aluno</span>
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-1 text-[11px] bg-emerald-600/80 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-md transition-colors cursor-pointer"
          >
            <RefreshCw className="w-3 h-3" /> Recarregar
          </button>
        </div>
      )}

      {/* 📸 Actual Image with Hardware-Accelerated Instant Rendering */}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        referrerPolicy="no-referrer"
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} transition-opacity duration-200 ease-out ${
          isLoaded || eager ? 'opacity-100' : 'opacity-90'
        }`}
        {...props}
      />
    </div>
  );
});

export default SmartImage;

