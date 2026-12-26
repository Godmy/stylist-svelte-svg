import type { SlotSvgSegment } from '$stylist/svg/interface/slot/svg-segment';

export function serializeStraightPath({ x1, y1, x2, y2 }: SlotSvgSegment): string {
	return `M ${x1} ${y1} L ${x2} ${y2}`;
}
