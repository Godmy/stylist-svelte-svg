import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';

/** Circular arc whose radius equals the distance between the ends. */
export function serializeArcPath({ x1, y1, x2, y2 }: SlotSvgSegment): string {
	const radius = Math.hypot(x2 - x1, y2 - y1);
	return `M ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2}`;
}
