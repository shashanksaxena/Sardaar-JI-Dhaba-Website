type OptimizedImageProps = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
  className?: string;
  pictureClassName?: string;
};

export function OptimizedImage({
  src,
  alt,
  width = 1200,
  height = 800,
  priority = false,
  className = 'h-full w-full object-cover',
  pictureClassName = 'block h-full w-full',
}: OptimizedImageProps) {
  const webpSrc = /\.(?:jpe?g|png)$/i.test(src)
    ? src.replace(/\.(?:jpe?g|png)$/i, '.webp')
    : null;

  return (
    <picture className={pictureClassName}>
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding={priority ? 'sync' : 'async'}
        className={className}
      />
    </picture>
  );
}

export function PhotoArt({
  src,
  alt,
  label,
  className = '',
  priority = false,
}: {
  src: string;
  alt: string;
  label?: string;
  className?: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative isolate overflow-hidden bg-secondary ${className}`}
      data-testid={label ? `image-${label.toLowerCase().replaceAll(/\s+/g, '-')}` : undefined}
    >
      <OptimizedImage
        src={src}
        alt={alt}
        priority={priority}
        pictureClassName="absolute inset-0 block h-full w-full"
        className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
      />
      {label && (
        <>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent" />
          <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-[#171717]/75 px-3 py-1 font-mono-brand text-[10px] uppercase tracking-[.18em] text-[#F7F1E7] backdrop-blur-sm">
            {label}
          </span>
        </>
      )}
    </div>
  );
}
