import { useState } from 'react';

export default function Photo({
  src,
  alt,
  blur,
  className = '',
  imageClassName = '',
  imgStyle,
  loading = 'lazy',
  fetchPriority,
  width,
  height,
  sizes,
  onLoad,
}) {
  const [loaded, setLoaded] = useState(false);

  return (
    <span
      className={`photo ${loaded ? 'is-loaded' : ''} ${className}`.trim()}
      style={blur ? { backgroundImage: `url("${blur}")` } : undefined}
    >
      <img
        className={`photo-img ${imageClassName}`.trim()}
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading={loading}
        fetchPriority={fetchPriority}
        decoding="async"
        sizes={sizes}
        style={imgStyle}
        onLoad={(event) => {
          setLoaded(true);
          onLoad?.(event);
        }}
      />
    </span>
  );
}
