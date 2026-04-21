// CSS-animated ripple circles — GPU composited via transform/opacity only.
// No JS animation loop. Pure CSS keyframes defined in globals.css.

interface Ripple {
  top:    string;
  left:   string;
  size:   number;
  delay:  string;
  dur:    string;
  opacity: number;
}

const RIPPLES: Ripple[] = [
  { top: '30%', left: '15%', size: 80,  delay: '0s',    dur: '3.5s', opacity: 0.12 },
  { top: '65%', left: '70%', size: 120, delay: '1.2s',  dur: '4s',   opacity: 0.08 },
  { top: '50%', left: '40%', size: 60,  delay: '2.5s',  dur: '3s',   opacity: 0.10 },
  { top: '20%', left: '80%', size: 90,  delay: '0.6s',  dur: '4.5s', opacity: 0.07 },
  { top: '78%', left: '25%', size: 70,  delay: '3.2s',  dur: '3.8s', opacity: 0.09 },
];

export function RippleCircles() {
  return (
    <>
      {RIPPLES.map((r, i) => (
        <div
          key={i}
          aria-hidden="true"
          className="absolute rounded-full border border-white animate-ripple parallax-layer"
          style={{
            top:             r.top,
            left:            r.left,
            width:           r.size,
            height:          r.size,
            opacity:         r.opacity,
            animationDelay:  r.delay,
            animationDuration: r.dur,
            transform:       'translate(-50%, -50%)',
          }}
        />
      ))}
    </>
  );
}
