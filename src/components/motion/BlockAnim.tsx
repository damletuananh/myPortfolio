export interface BlockAnimProps {
  variant?: 1 | 2 | 3 | 4;
  secondary?: boolean;
  className?: string;
}

export function BlockAnim({
  variant = 1,
  secondary = false,
  className = "",
}: BlockAnimProps) {
  return (
    <div
      className={`blockAnimWrapper style-${variant}-anim${secondary ? " secondary" : ""}${className ? ` ${className}` : ""}`}
      aria-hidden="true"
    >
      <div className="blockAnim" />
      <div className="blockAnim" />
      <div className="blockAnim" />
      <div className="blockAnim" />
    </div>
  );
}
