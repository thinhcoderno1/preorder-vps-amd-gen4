import type { CSSProperties, ReactNode } from "react";

interface GradientTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  animationSpeed?: number;
}

export function GradientText({
  children,
  className = "",
  colors = ["#ED1C24", "#FF5B61", "#FFFFFF", "#FF5B61"],
  animationSpeed = 9,
}: GradientTextProps) {
  const gradientColors = [...colors, colors[0]].join(", ");
  const style = {
    "--gradient-text-colors": gradientColors,
    "--gradient-text-speed": `${animationSpeed}s`,
  } as CSSProperties;

  return (
    <span className={`gradient-text ${className}`.trim()} style={style}>
      {children}
    </span>
  );
}
