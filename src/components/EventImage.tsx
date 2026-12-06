import {
  Activity,
  CloudRain,
  Flame,
  Shield,
  Snowflake,
  Sun,
  Wind,
} from 'lucide-react';
import {useState} from 'react';

interface EventImageProps {
  src: string;
  alt: string;
  kind?: 'earthquake' | 'rain' | 'fire' | 'wind' | 'snow' | 'sun' | 'default';
  className?: string;
}

export function EventImage({src, alt, kind = 'default', className = 'h-40 w-full'}: EventImageProps) {
  const [failed, setFailed] = useState(false);

  const Icon =
    kind === 'earthquake'
      ? Activity
      : kind === 'rain'
        ? CloudRain
        : kind === 'fire'
          ? Flame
          : kind === 'wind'
            ? Wind
            : kind === 'snow'
              ? Snowflake
              : kind === 'sun'
                ? Sun
                : Shield;

  if (failed || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-[#08142B] via-[#0F2244] to-[#1D4ED8] text-white/80 ${className}`}
        aria-label={alt}
      >
        <Icon className="h-9 w-9" />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}
