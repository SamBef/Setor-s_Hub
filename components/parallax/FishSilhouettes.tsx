// Pure SVG fish silhouettes — no images needed.
// Positioned absolutely within the parallax mid layer.

interface Fish {
  top:      string;
  left:     string;
  size:     number;
  opacity:  number;
  dir:      'right' | 'left';
  delay:    string;
}

const FISH: Fish[] = [
  { top: '18%', left: '8%',  size: 52, opacity: 0.18, dir: 'right', delay: '0s'    },
  { top: '55%', left: '75%', size: 38, opacity: 0.12, dir: 'left',  delay: '1.5s'  },
  { top: '72%', left: '20%', size: 64, opacity: 0.10, dir: 'right', delay: '3s'    },
  { top: '35%', left: '55%', size: 28, opacity: 0.15, dir: 'left',  delay: '0.8s'  },
  { top: '80%', left: '60%', size: 44, opacity: 0.09, dir: 'right', delay: '4s'    },
  { top: '25%', left: '40%', size: 22, opacity: 0.13, dir: 'right', delay: '2s'    },
  { top: '60%', left: '88%', size: 34, opacity: 0.08, dir: 'left',  delay: '5s'    },
];

function FishSVG({ size, opacity, dir, delay }: Omit<Fish, 'top' | 'left'>) {
  const flip = dir === 'left' ? 'scaleX(-1)' : undefined;
  const animClass = dir === 'right' ? 'animate-drift-right' : 'animate-drift-left';

  return (
    <svg
      viewBox="0 0 80 36"
      width={size}
      height={size * 0.45}
      fill="white"
      style={{
        opacity,
        transform: flip,
        animationDelay: delay,
        display: 'block',
      }}
      className={animClass}
      aria-hidden="true"
    >
      {/* Body */}
      <ellipse cx="42" cy="18" rx="28" ry="12" />
      {/* Tail */}
      <path d="M14,18 L2,6 L6,18 L2,30 Z" />
      {/* Dorsal fin */}
      <path d="M36,6 Q42,0 50,4 Q44,8 36,6Z" />
      {/* Eye */}
      <circle cx="58" cy="15" r="2.5" fill="rgba(5,37,61,0.6)" />
    </svg>
  );
}

export function FishSilhouettes() {
  return (
    <>
      {FISH.map((fish, i) => (
        <div
          key={i}
          className="absolute parallax-layer"
          style={{ top: fish.top, left: fish.left }}
          aria-hidden="true"
        >
          <FishSVG
            size={fish.size}
            opacity={fish.opacity}
            dir={fish.dir}
            delay={fish.delay}
          />
        </div>
      ))}
    </>
  );
}
