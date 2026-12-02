import React, { useRef, useState } from 'react';
import { Camera, ImageOff } from 'lucide-react';
import { readAndOptimizeImage } from '../utils/imageUpload';

interface ImageWithFallbackProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  onImageChange?: (newDataUrl: string) => void;
  changeLabel?: string;
  alwaysShowUpload?: boolean;
  compactUpload?: boolean;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = 'relative overflow-hidden bg-slate-100',
  onImageChange,
  changeLabel = 'Cambiar foto',
  alwaysShowUpload = false,
  compactUpload = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !onImageChange) return;
    setIsLoading(true);
    try {
      const optimized = await readAndOptimizeImage(file);
      setHasError(false);
      onImageChange(optimized);
    } catch {
      // Ignored gracefully
    } finally {
      setIsLoading(false);
      e.target.value = '';
    }
  };

  return (
    <div className={`group ${containerClassName}`}>
      {!hasError && src ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setHasError(true)}
          className={className}
        />
      ) : (
        <div className="flex flex-col items-center justify-center w-full h-full min-h-[120px] bg-muted-surface text-ink-muted p-4 text-center">
          <ImageOff className="w-6 h-6 mb-2 text-ink-muted" aria-hidden="true" />
          <span className="text-xs font-medium text-ink-secondary">{alt}</span>
        </div>
      )}

      {onImageChange && (
        <>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
            aria-label={changeLabel}
          />
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              inputRef.current?.click();
            }}
            disabled={isLoading}
            title={changeLabel}
            className={`no-print inline-flex items-center gap-1.5 rounded-lg border border-line bg-elevated/95 text-ink shadow-sm backdrop-blur-sm transition-all duration-150 hover:bg-elevated hover:border-cobalt-ink hover:text-cobalt-ink focus-visible:outline-2 focus-visible:outline-cobalt ${
              compactUpload
                ? 'px-2 py-1 text-[11px] font-medium'
                : 'px-3 py-1.5 text-xs font-medium'
            } ${
              alwaysShowUpload
                ? 'opacity-100'
                : 'opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100'
            } absolute top-3 right-3 z-10 cursor-pointer whitespace-nowrap`}
          >
            <Camera className="w-3.5 h-3.5 text-cobalt-ink shrink-0" aria-hidden="true" />
            <span>{isLoading ? 'Cargando...' : changeLabel}</span>
          </button>
        </>
      )}
    </div>
  );
};
