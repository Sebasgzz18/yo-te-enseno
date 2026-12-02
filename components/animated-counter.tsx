"use client";

import * as React from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";

interface AnimatedCounterProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  // Si es false, muestra la cifra final desde el primer momento (sin conteo).
  // Úsalo en cifras donde un valor intermedio se ve mal, como una calificación.
  animateValue?: boolean;
  className?: string;
}

export function AnimatedCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
  animateValue = true,
  className,
}: AnimatedCounterProps) {
  const format = React.useCallback(
    (n: number) =>
      n.toLocaleString("es-MX", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
      }),
    [decimals]
  );

  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });
  const reduceMotion = useReducedMotion();
  // Arranca con la cifra final: así el HTML del servidor, Google y quien
  // tenga el movimiento reducido ven el número real y nunca un "0".
  const [display, setDisplay] = React.useState(() => format(value));

  React.useEffect(() => {
    if (!animateValue || reduceMotion || !isInView) return;
    const controls = animate(0, value, {
      duration: 1.2,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(format(latest)),
      onComplete: () => setDisplay(format(value)),
    });
    return () => controls.stop();
  }, [animateValue, reduceMotion, isInView, value, format]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
