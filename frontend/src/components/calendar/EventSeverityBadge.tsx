import type { Severity } from "../../mocks/types";

interface EventSeverityBadgeProps {
  level: Severity;
}

export function EventSeverityBadge({ level }: EventSeverityBadgeProps) {
  return <span className={`severity ${level}`}>{level.toUpperCase()} 影响</span>;
}
