import React, { useState, useEffect, useRef } from 'react';
import { Image as ImageIcon, Loader2, RefreshCw } from 'lucide-react';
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

export const SmartImage: React.FC<SmartImageProps> = ({
  src,
  alt,
  className = '',
  containerClassName = '',
  fallbackSrc,
  eager = false,
  optimizedWidth = 640,
  ...props
}) => {
  // Try fast CDN WebP first, fallback to original src
  const fastUrl = getFastCdnImageUrl(src, optimizedWidth);
  const [currentSrc, setCurrentSrc] = useState<string>(fastUrl || src);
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
      return;
    }

    setIsLoaded(false);

    // Background pre-cache trigger
    const preloadImg = new Image();
    preloadImg.src = targetUrl;
    preloadImg.onload = () => {
      setIsLoaded(true);
    };
    preloadImg.onerror = () => {
      // If CDN fails, fallback directly to original raw src
      if (targetUrl !== src && src) {
        setCurrentSrc(src);
      } else if (fallbackSrc) {
        setCurrentSrc(fallbackSrc);
      } else {
        setHasError(true);
      }
    };
  }, [src, fallbackSrc, optimizedWidth]);

  const handleImageError = () => {
    // If the fast CDN URL failed, try the original direct URL
    if (currentSrc !== src && src) {
      setCurrentSrc(src);
    } else if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setHasError(true);
    }
  };

  const handleRetry = (e: React.MouseEvent) => {
    e.stopPropagation();
    setHasError(false);
    setIsLoaded(false);
    setCurrentSrc(`${src}?retry=${Date.now()}`);
  };

  return (
    <div className={`relative overflow-hidden bg-slate-900 ${containerClassName}`}>
      {/* 🌟 Dark Shimmer Skeleton (no white flashes) */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 z-0 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 animate-pulse flex flex-col items-center justify-center text-slate-400">
          <div className="p-2.5 bg-slate-800/80 rounded-full shadow-lg mb-1.5 backdrop-blur-sm border border-slate-700">
            <Loader2 className="w-5 h-5 text-emerald-400 animate-spin" />
          </div>
          <span className="text-[10px] font-semibold text-slate-400 tracking-wider uppercase font-mono">
            Carregando foto...
          </span>
        </div>
      )}

      {/* ⚠️ Graceful Error Fallback with Retry */}
      {hasError && (
        <div className="absolute inset-0 z-0 bg-slate-900 flex flex-col items-center justify-center text-slate-400 p-4 text-center">
          <ImageIcon className="w-8 h-8 text-emerald-400/60 mb-2" />
          <span className="text-xs text-slate-300 font-medium mb-2">Resultado Real do Aluno</span>
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-1 text-[11px] bg-emerald-600/80 hover:bg-emerald-600 text-white px-2.5 py-1 rounded-md transition-colors"
          >
            <RefreshCw className="w-3 h-3" /> Recarregar
          </button>
        </div>
      )}

      {/* 📸 Actual Image with Hardware-Accelerated Rendering */}
      <img
        ref={imgRef}
        src={currentSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eager ? 'high' : 'auto'}
        referrerPolicy="no-referrer"
        crossOrigin="anonymous"
        onLoad={() => setIsLoaded(true)}
        onError={handleImageError}
        className={`${className} transition-opacity duration-300 ease-out ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        {...props}
      />
    </div>
  );
};

export default SmartImage;
