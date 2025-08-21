'use client';

import { useEffect, useState } from 'react';

const Firefly = ({ style, id }: { style: React.CSSProperties, id: number }) => (
  <div className="pointer-events-none absolute rounded-full" style={style}>
    <style jsx>{`
      @keyframes drift-${id} {
        0% {
          transform: translate(0px, 0px) scale(1);
          opacity: ${style.opacity};
        }
        50% {
          transform: translate(${Math.sin(id) * 150}px, ${Math.cos(id) * -150}px) scale(0.8);
          opacity: ${Number(style.opacity || 1) * 0.5};
        }
        100% {
          transform: translate(0px, 0px) scale(1);
          opacity: ${style.opacity};
        }
      }
      .firefly-glow {
        animation: glow 4s infinite alternate;
      }
      @keyframes glow {
        0% { box-shadow: 0 0 3px 1px hsl(var(--accent) / 0.7); }
        100% { box-shadow: 0 0 8px 3px hsl(var(--accent) / 0.3); }
      }
    `}</style>
    <div className="firefly-glow w-full h-full rounded-full bg-accent" />
  </div>
);

export default function AnimatedBackground() {
  const [fireflies, setFireflies] = useState<JSX.Element[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  useEffect(() => {
    if (isClient) {
      const generateFireflies = () => {
        const newFireflies = Array.from({ length: 20 }).map((_, i) => {
          const size = 1 + Math.random() * 2;
          const style: React.CSSProperties = {
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${size}px`,
            height: `${size}px`,
            opacity: 0.2 + Math.random() * 0.5,
            animation: `drift-${i} ${10 + Math.random() * 20}s linear ${Math.random() * 10}s infinite`,
          };
          return <Firefly key={i} id={i} style={style} />;
        });
        setFireflies(newFireflies);
      };

      generateFireflies();
    }
  }, [isClient]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none bg-background">
      {isClient && (
        <>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
          {fireflies}
        </>
      )}
    </div>
  );
}
